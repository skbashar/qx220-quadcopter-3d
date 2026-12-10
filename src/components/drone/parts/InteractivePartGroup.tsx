'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { DRONE_PARTS_BY_ID, DronePartId } from '@/data/droneParts';

export interface PartInteractionProps {
  partId: DronePartId;
  explodeFactor: number;
  selectedPart: DronePartId | null;
  hoveredPart: DronePartId | null;
  onSelect: (id: DronePartId) => void;
  onHover: (id: DronePartId | null) => void;
  buildMode: boolean;
  currentBuildStep: number;
  isDark: boolean;
}

interface InteractivePartGroupProps extends PartInteractionProps {
  /** Override root position animation when child meshes handle their own radial explosion (e.g., motors/props) */
  customExplode?: boolean;
  tooltipOffset?: [number, number, number];
  children: (state: {
    isSelected: boolean;
    isHovered: boolean;
    isDimmed: boolean;
    emissive: string;
    emissiveIntensity: number;
    effectiveExplode: number;
  }) => React.ReactNode;
}

export function InteractivePartGroup({
  partId,
  explodeFactor,
  selectedPart,
  hoveredPart,
  onSelect,
  onHover,
  buildMode,
  currentBuildStep,
  isDark,
  customExplode = false,
  tooltipOffset = [0, 0.45, 0],
  children,
}: InteractivePartGroupProps) {
  const groupRef = useRef<THREE.Group>(null);
  const part = DRONE_PARTS_BY_ID[partId];

  const isVisible = !buildMode || part.buildStep <= currentBuildStep;
  const isCurrentBuildPart = buildMode && part.buildStep === currentBuildStep;
  const isSelected = selectedPart === partId;
  const isHovered = hoveredPart === partId;
  const isDimmed = selectedPart !== null && !isSelected && !isHovered;

  // Track snap-in animation for build mode
  const snapProgressRef = useRef(isVisible ? 1 : 0);
  const effectiveExplodeRef = useRef(explodeFactor);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const targetSnap = isVisible ? 1 : 0;
    snapProgressRef.current = THREE.MathUtils.damp(
      snapProgressRef.current,
      targetSnap,
      6.5,
      delta
    );

    // When entering a build step, start offset like exploded and smoothly snap to 0
    const buildOffsetFactor = buildMode ? 1 - snapProgressRef.current : 0;
    const targetExplode = buildMode ? buildOffsetFactor : explodeFactor;
    effectiveExplodeRef.current = THREE.MathUtils.damp(
      effectiveExplodeRef.current,
      targetExplode,
      7.5,
      delta
    );

    if (groupRef.current) {
      const s = THREE.MathUtils.clamp(snapProgressRef.current, 0.001, 1);
      groupRef.current.scale.setScalar(isVisible ? s : 0.001);
      groupRef.current.visible = snapProgressRef.current > 0.02;

      if (!customExplode) {
        const ef = effectiveExplodeRef.current;
        const [ax, ay, az] = part.assembledPosition;
        const [ex, ey, ez] = part.explodedOffset;
        groupRef.current.position.set(
          ax + ex * ef,
          ay + ey * ef,
          az + ez * ef
        );
      } else {
        groupRef.current.position.set(...part.assembledPosition);
      }
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!isVisible) return;
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onHover(partId);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    if (hoveredPart === partId) {
      onHover(null);
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!isVisible) return;
    e.stopPropagation();
    onSelect(partId);
  };

  const emissive = isSelected
    ? '#38bdf8'
    : isHovered
      ? '#7dd3fc'
      : isCurrentBuildPart
        ? '#f59e0b'
        : '#000000';

  const emissiveIntensity = isSelected
    ? 0.42
    : isHovered
      ? 0.28
      : isCurrentBuildPart
        ? 0.16
        : 0;

  return (
    <group
      ref={groupRef}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {children({
        isSelected,
        isHovered,
        isDimmed,
        emissive,
        emissiveIntensity,
        effectiveExplode: buildMode ? 0 : explodeFactor,
      })}

      {isHovered && isVisible && (
        <Html
          position={tooltipOffset}
          center
          distanceFactor={8}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium shadow-xl backdrop-blur-md transition-all ${
              isDark
                ? 'border-sky-400/40 bg-slate-950/90 text-slate-100'
                : 'border-sky-600/30 bg-white/95 text-slate-900'
            }`}
          >
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
            {part.name}
          </div>
        </Html>
      )}
    </group>
  );
}
