'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Grid,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { DRONE_PARTS_BY_ID, DronePartId } from '@/data/droneParts';
import { CarbonFramePart } from './parts/CarbonFramePart';
import { LandingGearPart } from './parts/LandingGearPart';
import { MotorsPart } from './parts/MotorsPart';
import { PropellersPart } from './parts/PropellersPart';
import { EscPart } from './parts/EscPart';
import { FlightControllerPart } from './parts/FlightControllerPart';
import { FpvCameraPart } from './parts/FpvCameraPart';
import { VtxPart } from './parts/VtxPart';
import { ReceiverPart } from './parts/ReceiverPart';
import { BatteryPart } from './parts/BatteryPart';
import { GpsPart } from './parts/GpsPart';

export type CameraPreset = 'isometric' | 'top' | 'front' | 'side';

export const CAMERA_PRESETS: Record<
  CameraPreset,
  { position: [number, number, number]; target: [number, number, number] }
> = {
  isometric: { position: [4.6, 3.1, 4.8], target: [0, 0.35, 0] },
  top: { position: [0.01, 6.4, 0.01], target: [0, 0.2, 0] },
  front: { position: [0, 1.0, 5.6], target: [0, 0.4, 0] },
  side: { position: [5.8, 1.2, 0.01], target: [0, 0.4, 0] },
};

export interface DroneSceneProps {
  explodeFactor: number;
  selectedPart: DronePartId | null;
  hoveredPart: DronePartId | null;
  onSelectPart: (id: DronePartId | null) => void;
  onHoverPart: (id: DronePartId | null) => void;
  buildMode: boolean;
  currentBuildStep: number;
  autoRotate: boolean;
  spinProps: boolean;
  cameraPreset: CameraPreset;
  cameraTrigger: number;
  isDark: boolean;
}

interface CameraRigProps {
  selectedPart: DronePartId | null;
  explodeFactor: number;
  buildMode: boolean;
  cameraPreset: CameraPreset;
  cameraTrigger: number;
  autoRotate: boolean;
}

function CameraRig({
  selectedPart,
  explodeFactor,
  buildMode,
  cameraPreset,
  cameraTrigger,
  autoRotate,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  const desiredPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.isometric.position));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.isometric.target));
  const isTransitioning = useRef(false);

  // Trigger smooth camera focus when a part is selected
  useEffect(() => {
    if (!selectedPart) return;
    const part = DRONE_PARTS_BY_ID[selectedPart];
    const ef = buildMode ? 0 : explodeFactor;
    const [ex, ey, ez] = part.explodedOffset;
    const [tx, ty, tz] = part.cameraTarget;
    const [px, py, pz] = part.cameraPosition;

    desiredTarget.current.set(tx + ex * ef * 0.75, ty + ey * ef * 0.75, tz + ez * ef * 0.75);
    desiredPos.current.set(px + ex * ef * 0.75, py + ey * ef * 0.75, pz + ez * ef * 0.75);
    isTransitioning.current = true;
  }, [selectedPart, buildMode]); // Intentionally only re-focus on selection change, not every slider tick

  // Trigger smooth camera move when user clicks a preset or Reset View
  useEffect(() => {
    if (cameraTrigger === 0) return;
    const preset = CAMERA_PRESETS[cameraPreset];
    desiredPos.current.set(...preset.position);
    desiredTarget.current.set(...preset.target);
    isTransitioning.current = true;
  }, [cameraPreset, cameraTrigger]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (isTransitioning.current && controlsRef.current) {
      camera.position.lerp(desiredPos.current, 1 - Math.exp(-5.5 * delta));
      controlsRef.current.target.lerp(
        desiredTarget.current,
        1 - Math.exp(-6.5 * delta)
      );
      controlsRef.current.update();

      if (
        camera.position.distanceTo(desiredPos.current) < 0.03 &&
        controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
      ) {
        isTransitioning.current = false;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      autoRotate={autoRotate && !isTransitioning.current}
      autoRotateSpeed={1.15}
      minDistance={1.6}
      maxDistance={14}
      maxPolarAngle={Math.PI * 0.56}
      onStart={() => {
        // Yield immediately when user drags or zooms
        isTransitioning.current = false;
      }}
    />
  );
}

/** Subtle vertical assembly axis guide line visible during exploded view */
function AssemblyGuides({
  explodeFactor,
  buildMode,
  isDark,
}: {
  explodeFactor: number;
  buildMode: boolean;
  isDark: boolean;
}) {
  if (buildMode || explodeFactor < 0.08) return null;
  const opacity = Math.min(explodeFactor * 0.35, 0.32);
  const color = isDark ? '#38bdf8' : '#0284c7';

  return (
    <group>
      {/* Center vertical stack alignment axis */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.006, 0.006, 4.4 * explodeFactor, 6]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </mesh>
    </group>
  );
}

export function DroneScene({
  explodeFactor,
  selectedPart,
  hoveredPart,
  onSelectPart,
  onHoverPart,
  buildMode,
  currentBuildStep,
  autoRotate,
  spinProps,
  cameraPreset,
  cameraTrigger,
  isDark,
}: DroneSceneProps) {
  const sharedProps = {
    explodeFactor,
    selectedPart,
    hoveredPart,
    onSelect: (id: DronePartId) => onSelectPart(id),
    onHover: onHoverPart,
    buildMode,
    currentBuildStep,
    isDark,
  };

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: CAMERA_PRESETS.isometric.position, fov: 38, near: 0.1, far: 60 }}
      onPointerMissed={() => onSelectPart(null)}
      className="h-full w-full"
    >
      <color attach="background" args={[isDark ? '#090d14' : '#f1f5f9']} />
      <fog attach="fog" args={[isDark ? '#090d14' : '#f1f5f9', 14, 34]} />

      {/* Studio Procedural HDRI Environment (100% local Lightformers, zero external fetches) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={isDark ? 2.4 : 2.0}
          position={[0, 8, 2]}
          scale={[10, 6, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          color="#f8fafc"
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 1.8 : 1.4}
          position={[8, 4, 5]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
          color="#bae6fd"
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 1.4 : 1.1}
          position={[-8, 3, -5]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
          color="#fde68a"
        />
        <Lightformer
          form="ring"
          intensity={1.0}
          position={[0, -4, 0]}
          scale={[10, 10, 1]}
          rotation={[-Math.PI / 2, 0, 0]}
          color={isDark ? '#1e293b' : '#cbd5e1'}
        />
      </Environment>

      {/* Studio 3-Point Lighting */}
      <hemisphereLight
        args={[isDark ? '#dbeafe' : '#ffffff', isDark ? '#0f172a' : '#cbd5e1', isDark ? 0.55 : 0.85]}
      />
      <directionalLight
        position={[5, 8, 6]}
        intensity={isDark ? 1.6 : 1.8}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={25}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-6, 4, -5]}
        intensity={isDark ? 0.7 : 0.5}
        color="#7dd3fc"
      />

      {/* Drone Assembly Group */}
      <group position={[0, 0, 0]}>
        <CarbonFramePart partId="frame" {...sharedProps} />
        <LandingGearPart partId="landing-gear" {...sharedProps} />
        <EscPart partId="esc" {...sharedProps} />
        <FlightControllerPart partId="fc" {...sharedProps} />
        <MotorsPart partId="motors" {...sharedProps} />
        <FpvCameraPart partId="fpv-camera" {...sharedProps} />
        <VtxPart partId="vtx" {...sharedProps} />
        <ReceiverPart partId="receiver" {...sharedProps} />
        <GpsPart partId="gps" {...sharedProps} />
        <BatteryPart partId="battery" {...sharedProps} />
        <PropellersPart partId="propellers" spinProps={spinProps} {...sharedProps} />

        <AssemblyGuides
          explodeFactor={explodeFactor}
          buildMode={buildMode}
          isDark={isDark}
        />
      </group>

      {/* Ground Contact Shadow & Engineering Grid Floor */}
      <ContactShadows
        position={[0, -0.32, 0]}
        opacity={isDark ? 0.55 : 0.35}
        scale={10}
        blur={2.2}
        far={4.5}
        color={isDark ? '#020617' : '#334155'}
      />
      <Grid
        position={[0, -0.325, 0]}
        args={[26, 26]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor={isDark ? '#172033' : '#cbd5e1'}
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor={isDark ? '#253552' : '#94a3b8'}
        fadeDistance={18}
        fadeStrength={1.5}
        infiniteGrid
      />

      <CameraRig
        selectedPart={selectedPart}
        explodeFactor={explodeFactor}
        buildMode={buildMode}
        cameraPreset={cameraPreset}
        cameraTrigger={cameraTrigger}
        autoRotate={autoRotate}
      />
    </Canvas>
  );
}
