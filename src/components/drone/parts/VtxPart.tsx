'use client';

import React, { useMemo } from 'react';
import { getPcbTraceTexture } from '@/lib/proceduralTextures';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

export function VtxPart(props: PartInteractionProps) {
  const pcbMap = useMemo(() => getPcbTraceTexture('#211026', '#3d1c47'), []);

  return (
    <InteractivePartGroup {...props} tooltipOffset={[0.2, 0.85, -0.2]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* VTX Main PCB */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.56, 0.045, 0.44]} />
            <meshStandardMaterial
              map={pcbMap}
              color={isDimmed ? '#1e293b' : '#ffffff'}
              roughness={0.48}
              metalness={0.22}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Brushed Aluminum RF EMI Shield Can / Heatsink */}
          <mesh position={[-0.04, 0.062, 0]} castShadow>
            <boxGeometry args={[0.38, 0.085, 0.34]} />
            <meshStandardMaterial
              color={isDimmed ? '#334155' : '#94a3b8'}
              roughness={0.24}
              metalness={0.9}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Channel Status LED */}
          <mesh position={[-0.22, 0.04, 0.14]}>
            <boxGeometry args={[0.04, 0.025, 0.04]} />
            <meshStandardMaterial
              color="#ec4899"
              emissive="#ec4899"
              emissiveIntensity={1.5}
            />
          </mesh>

          {/* Gold MMCX Coaxial Connector */}
          <mesh position={[0.22, 0.06, -0.14]} castShadow>
            <cylinderGeometry args={[0.045, 0.045, 0.09, 12]} />
            <meshStandardMaterial
              color="#eab308"
              roughness={0.22}
              metalness={0.95}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Vertical Coaxial Cable + 5.8 GHz Dipole Antenna */}
          <group position={[0.22, 0.1, -0.14]} rotation={[-0.14, 0, -0.06]}>
            {/* Rigid Coax Mast */}
            <mesh position={[0, 0.42, 0]} castShadow>
              <cylinderGeometry args={[0.022, 0.024, 0.84, 12]} />
              <meshStandardMaterial
                color="#111827"
                roughness={0.6}
                metalness={0.25}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Heat-Shrink Balun Sleeve */}
            <mesh position={[0, 0.88, 0]} castShadow>
              <cylinderGeometry args={[0.055, 0.048, 0.22, 16]} />
              <meshStandardMaterial
                color="#ec4899"
                roughness={0.45}
                metalness={0.18}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Active Brass Dipole Tip */}
            <mesh position={[0, 1.06, 0]} castShadow>
              <cylinderGeometry args={[0.018, 0.022, 0.18, 12]} />
              <meshStandardMaterial
                color="#facc15"
                roughness={0.2}
                metalness={0.94}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          </group>
        </group>
      )}
    </InteractivePartGroup>
  );
}
