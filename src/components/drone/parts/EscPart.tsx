'use client';

import React, { useMemo } from 'react';
import { getPcbTraceTexture } from '@/lib/proceduralTextures';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

const MOTOR_PAD_CORNERS: Array<{ x: number; z: number }> = [
  { x: 0.36, z: 0.25 },
  { x: 0.36, z: 0.14 },
  { x: 0.36, z: 0.03 },
  { x: -0.36, z: 0.25 },
  { x: -0.36, z: 0.14 },
  { x: -0.36, z: 0.03 },
  { x: 0.36, z: -0.25 },
  { x: 0.36, z: -0.14 },
  { x: 0.36, z: -0.03 },
  { x: -0.36, z: -0.25 },
  { x: -0.36, z: -0.14 },
  { x: -0.36, z: -0.03 },
];

const MOSFET_POSITIONS: Array<[number, number]> = [
  [0.18, 0.22],
  [0.18, 0.08],
  [0.18, -0.08],
  [0.18, -0.22],
  [-0.18, 0.22],
  [-0.18, 0.08],
  [-0.18, -0.08],
  [-0.18, -0.22],
];

export function EscPart(props: PartInteractionProps) {
  const pcbMap = useMemo(() => getPcbTraceTexture('#0c211d', '#153a33'), []);

  return (
    <InteractivePartGroup {...props} tooltipOffset={[0, 0.32, 0]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* Main 4-in-1 ESC PCB */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.84, 0.048, 0.84]} />
            <meshStandardMaterial
              map={pcbMap}
              color={isDimmed ? '#1e293b' : '#ffffff'}
              roughness={0.55}
              metalness={0.18}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* 12x Gold-Plated Motor Phase Solder Pads */}
          {MOTOR_PAD_CORNERS.map((pad, idx) => (
            <mesh key={idx} position={[pad.x, 0.028, pad.z]}>
              <boxGeometry args={[0.09, 0.012, 0.065]} />
              <meshStandardMaterial
                color="#eab308"
                roughness={0.22}
                metalness={0.92}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          ))}

          {/* High-Current MOSFET Bank */}
          {MOSFET_POSITIONS.map(([mx, mz], idx) => (
            <mesh key={idx} position={[mx, 0.038, mz]} castShadow>
              <boxGeometry args={[0.11, 0.028, 0.09]} />
              <meshStandardMaterial
                color="#111827"
                roughness={0.4}
                metalness={0.35}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          ))}

          {/* Current Sense Shunt Resistor (Center-Rear) */}
          <mesh position={[0, 0.04, -0.18]} castShadow>
            <boxGeometry args={[0.16, 0.03, 0.09]} />
            <meshStandardMaterial
              color="#94a3b8"
              roughness={0.25}
              metalness={0.85}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Main Battery + / - Heavy Solder Pads at Rear */}
          <mesh position={[0.11, 0.032, -0.36]}>
            <boxGeometry args={[0.14, 0.018, 0.1]} />
            <meshStandardMaterial
              color="#ef4444"
              roughness={0.3}
              metalness={0.7}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
          <mesh position={[-0.11, 0.032, -0.36]}>
            <boxGeometry args={[0.14, 0.018, 0.1]} />
            <meshStandardMaterial
              color="#334155"
              roughness={0.3}
              metalness={0.8}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* 35V 1000uF Low-ESR Electrolytic Capacitor */}
          <group position={[0, 0.01, -0.53]} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.072, 0.072, 0.24, 18]} />
              <meshStandardMaterial
                color="#0f172a"
                roughness={0.35}
                metalness={0.3}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Silver aluminum cap top */}
            <mesh position={[0, 0.122, 0]}>
              <cylinderGeometry args={[0.068, 0.068, 0.01, 18]} />
              <meshStandardMaterial
                color="#cbd5e1"
                roughness={0.2}
                metalness={0.95}
              />
            </mesh>
            {/* Gold negative stripe */}
            <mesh position={[0.064, 0, 0]}>
              <boxGeometry args={[0.015, 0.2, 0.04]} />
              <meshStandardMaterial color="#facc15" roughness={0.4} />
            </mesh>
          </group>

          {/* 8-Pin JST-SH Stack Harness Socket */}
          <mesh position={[0, 0.045, 0.26]} castShadow>
            <boxGeometry args={[0.22, 0.045, 0.09]} />
            <meshStandardMaterial
              color="#f8fafc"
              roughness={0.5}
              metalness={0.05}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        </group>
      )}
    </InteractivePartGroup>
  );
}
