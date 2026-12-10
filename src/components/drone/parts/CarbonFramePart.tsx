'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { getCarbonFiberTextures } from '@/lib/proceduralTextures';
import { MOTOR_POSITIONS } from '@/data/droneParts';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

function createChamferedPlateGeometry(
  width: number,
  length: number,
  thickness: number,
  chamfer: number,
  holes: Array<[number, number, number]> = []
): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hl = length / 2;
  const c = chamfer;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + c, -hl);
  shape.lineTo(hw - c, -hl);
  shape.lineTo(hw, -hl + c);
  shape.lineTo(hw, hl - c);
  shape.lineTo(hw - c, hl);
  shape.lineTo(-hw + c, hl);
  shape.lineTo(-hw, hl - c);
  shape.lineTo(-hw, -hl + c);
  shape.closePath();

  for (const [hx, hy, hr] of holes) {
    const hole = new THREE.Path();
    hole.absarc(hx, hy, hr, 0, Math.PI * 2, false);
    shape.holes.push(hole);
  }

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  // Rotate so plate lies flat in XZ plane, centered in Y
  geom.rotateX(-Math.PI / 2);
  geom.translate(0, -thickness / 2, 0);
  return geom;
}

function createArmGeometry(): THREE.ExtrudeGeometry {
  // Arm extends along +X from 0 to 1.85 (diagonal distance from center to motor)
  const shape = new THREE.Shape();
  shape.moveTo(0.2, -0.17);
  shape.lineTo(1.62, -0.12);
  shape.absarc(1.85, 0, 0.25, -Math.PI * 0.72, Math.PI * 0.72, false);
  shape.lineTo(1.62, 0.12);
  shape.lineTo(0.2, 0.17);
  shape.closePath();

  // Center shaft clearance hole + 4 M3 motor mounting holes
  const centerHole = new THREE.Path();
  centerHole.absarc(1.85, 0, 0.075, 0, Math.PI * 2, false);
  shape.holes.push(centerHole);

  const mountOffsets = [
    [0.14, 0.14],
    [-0.14, 0.14],
    [0.14, -0.14],
    [-0.14, -0.14],
  ];
  for (const [ox, oy] of mountOffsets) {
    const mHole = new THREE.Path();
    mHole.absarc(1.85 + ox, oy, 0.028, 0, Math.PI * 2, false);
    shape.holes.push(mHole);
  }

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geom.rotateX(-Math.PI / 2);
  geom.translate(0, -0.045, 0);
  return geom;
}

export function CarbonFramePart(props: PartInteractionProps) {
  const topPlateRef = useRef<THREE.Mesh>(null);
  const { map, bumpMap } = useMemo(() => getCarbonFiberTextures(), []);

  const bottomPlateGeom = useMemo(
    () =>
      createChamferedPlateGeometry(1.16, 1.78, 0.085, 0.18, [
        [0.3, 0.3, 0.032],
        [-0.3, 0.3, 0.032],
        [0.3, -0.3, 0.032],
        [-0.3, -0.3, 0.032],
        [0, 0.65, 0.09],
        [0, -0.65, 0.09],
      ]),
    []
  );

  const topPlateGeom = useMemo(
    () =>
      createChamferedPlateGeometry(0.98, 1.62, 0.068, 0.15, [
        [0.42, 0.58, 0.03],
        [-0.42, 0.58, 0.03],
        [0.42, -0.58, 0.03],
        [-0.42, -0.58, 0.03],
        [0, 0.25, 0.07],
        [0, -0.25, 0.07],
      ]),
    []
  );

  const armGeom = useMemo(() => createArmGeometry(), []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (topPlateRef.current) {
      // Lift top plate cleanly in exploded mode so ESC/FC stack is completely visible
      const targetY =
        0.82 + (props.buildMode ? 0 : props.explodeFactor * 1.15);
      topPlateRef.current.position.y = THREE.MathUtils.damp(
        topPlateRef.current.position.y,
        targetY,
        7.5,
        delta
      );
    }
  });

  // Angles for the 4 arms radiating to MOTOR_POSITIONS
  const armAngles = useMemo(
    () => MOTOR_POSITIONS.map((m) => Math.atan2(-m.z, m.x)),
    []
  );

  return (
    <InteractivePartGroup {...props} tooltipOffset={[0, 0.95, 0]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* Bottom Carbon Plate */}
          <mesh
            geometry={bottomPlateGeom}
            castShadow
            receiveShadow
            position={[0, 0, 0]}
          >
            <meshStandardMaterial
              map={map}
              bumpMap={bumpMap}
              bumpScale={0.015}
              color={isDimmed ? '#334155' : '#cfd8e3'}
              roughness={0.36}
              metalness={0.32}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* 4x Carbon Fiber X-Arms */}
          {armAngles.map((angle, idx) => (
            <mesh
              key={idx}
              geometry={armGeom}
              rotation={[0, angle, 0]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                map={map}
                bumpMap={bumpMap}
                bumpScale={0.015}
                color={isDimmed ? '#334155' : '#d8e1ec'}
                roughness={0.35}
                metalness={0.35}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          ))}

          {/* Top Carbon Plate (lifts independently in Exploded Mode) */}
          <mesh
            ref={topPlateRef}
            geometry={topPlateGeom}
            position={[0, 0.82, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              map={map}
              bumpMap={bumpMap}
              bumpScale={0.015}
              color={isDimmed ? '#334155' : '#cfd8e3'}
              roughness={0.34}
              metalness={0.32}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        </group>
      )}
    </InteractivePartGroup>
  );
}
