'use client';

import React from 'react';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

export function BatteryPart(props: PartInteractionProps) {
  return (
    <InteractivePartGroup {...props} tooltipOffset={[0, 0.48, 0]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* Main 4S LiPo Cell Pack Body */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.84, 0.52, 1.46]} />
            <meshStandardMaterial
              color={isDimmed ? '#1e293b' : '#182234'}
              roughness={0.38}
              metalness={0.22}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Technical Spec Label Stripe (Electric Amber / Gold) */}
          <mesh position={[0, 0.264, 0]}>
            <boxGeometry args={[0.74, 0.008, 1.24]} />
            <meshStandardMaterial
              color={isDimmed ? '#475569' : '#eab308'}
              roughness={0.42}
              metalness={0.25}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
          {/* Side cell-count accent bars */}
          {[-0.424, 0.424].map((sx, idx) => (
            <mesh key={idx} position={[sx, 0.06, 0]}>
              <boxGeometry args={[0.008, 0.14, 1.15]} />
              <meshStandardMaterial
                color={isDimmed ? '#334155' : '#0284c7'}
                roughness={0.35}
                metalness={0.3}
              />
            </mesh>
          ))}

          {/* Kevlar Velcro Battery Strap wrapping around pack */}
          <group position={[0, -0.02, 0.02]}>
            <mesh castShadow>
              <boxGeometry args={[0.89, 0.58, 0.28]} />
              <meshStandardMaterial
                color="#0f172a"
                roughness={0.92}
                metalness={0.05}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Steel Strap Buckle on top */}
            <mesh position={[0, 0.305, 0]} castShadow>
              <boxGeometry args={[0.34, 0.035, 0.31]} />
              <meshStandardMaterial
                color="#94a3b8"
                roughness={0.25}
                metalness={0.9}
              />
            </mesh>
          </group>

          {/* 12AWG Red (+) and Black (-) Silicone Power Leads */}
          <mesh
            position={[0.14, -0.06, -0.82]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
          >
            <cylinderGeometry args={[0.038, 0.038, 0.22, 12]} />
            <meshStandardMaterial color="#dc2626" roughness={0.65} />
          </mesh>
          <mesh
            position={[-0.14, -0.06, -0.82]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
          >
            <cylinderGeometry args={[0.038, 0.038, 0.22, 12]} />
            <meshStandardMaterial color="#111827" roughness={0.65} />
          </mesh>

          {/* Iconic Yellow XT60 High-Current Connector */}
          <group position={[0, -0.06, -0.98]}>
            <mesh castShadow>
              <boxGeometry args={[0.36, 0.18, 0.2]} />
              <meshStandardMaterial
                color="#facc15"
                roughness={0.35}
                metalness={0.12}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Gold bullet contacts inside XT60 */}
            <mesh position={[0.08, 0, -0.105]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.02, 12]} />
              <meshStandardMaterial color="#ca8a04" metalness={0.95} roughness={0.2} />
            </mesh>
            <mesh position={[-0.08, 0, -0.105]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.02, 12]} />
              <meshStandardMaterial color="#ca8a04" metalness={0.95} roughness={0.2} />
            </mesh>
          </group>

          {/* White 5-Pin JST-XH 4S Balance Plug */}
          <mesh position={[-0.26, 0.12, -0.78]} castShadow>
            <boxGeometry args={[0.18, 0.09, 0.12]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.5} />
          </mesh>
        </group>
      )}
    </InteractivePartGroup>
  );
}
