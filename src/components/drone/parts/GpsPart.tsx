'use client';

import React from 'react';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

export function GpsPart(props: PartInteractionProps) {
  return (
    <InteractivePartGroup {...props} tooltipOffset={[0, 0.35, 0]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* Rear Angled TPU Mast Arm connecting down to top plate */}
          <mesh
            position={[0, -0.14, 0.12]}
            rotation={[0.45, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.14, 0.34, 0.1]} />
            <meshStandardMaterial
              color={isDimmed ? '#1e293b' : '#111827'}
              roughness={0.82}
              metalness={0.08}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* M10 GPS Protective Puck Shell */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.4, 0.12, 0.4]} />
            <meshStandardMaterial
              color={isDimmed ? '#1e293b' : '#0f172a'}
              roughness={0.55}
              metalness={0.18}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Tuned Beige Ceramic Patch Antenna Element */}
          <mesh position={[0, 0.072, 0]} castShadow>
            <boxGeometry args={[0.31, 0.042, 0.31]} />
            <meshStandardMaterial
              color={isDimmed ? '#64748b' : '#e7d7b8'}
              roughness={0.32}
              metalness={0.1}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Silver Center Feed Dot on Ceramic Patch */}
          <mesh position={[0, 0.095, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.008, 12]} />
            <meshStandardMaterial
              color="#cbd5e1"
              roughness={0.18}
              metalness={0.95}
            />
          </mesh>

          {/* Satellite Fix Green LED */}
          <mesh position={[0.14, 0.065, 0.15]}>
            <boxGeometry args={[0.035, 0.015, 0.035]} />
            <meshStandardMaterial
              color="#10b981"
              emissive="#10b981"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      )}
    </InteractivePartGroup>
  );
}
