'use client';

import React from 'react';
import { MOTOR_POSITIONS } from '@/data/droneParts';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

const STANDOFF_POSITIONS: Array<[number, number]> = [
  [0.42, 0.58],
  [-0.42, 0.58],
  [0.42, -0.58],
  [-0.42, -0.58],
];

const STACK_BOLT_POSITIONS: Array<[number, number]> = [
  [0.3, 0.3],
  [-0.3, 0.3],
  [0.3, -0.3],
  [-0.3, -0.3],
];

export function LandingGearPart(props: PartInteractionProps) {
  return (
    <InteractivePartGroup {...props} tooltipOffset={[0, -0.4, 0]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* 4x TPU Landing Skids mounted beneath arm tips */}
          {MOTOR_POSITIONS.map((m) => (
            <group key={m.id} position={[m.x, -0.17, m.z]}>
              {/* Main rubber shock-absorbing foot */}
              <mesh castShadow receiveShadow>
                <cylinderGeometry args={[0.16, 0.13, 0.24, 16]} />
                <meshStandardMaterial
                  color={isDimmed ? '#222' : '#1f2937'}
                  roughness={0.85}
                  metalness={0.05}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
              {/* Grip tread ring */}
              <mesh position={[0, -0.1, 0]} castShadow>
                <torusGeometry args={[0.125, 0.022, 10, 20]} />
                <meshStandardMaterial
                  color="#ef4444"
                  roughness={0.6}
                  metalness={0.15}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
            </group>
          ))}

          {/* 4x Red Anodized 7075 Aluminum Standoffs */}
          {STANDOFF_POSITIONS.map(([sx, sz], idx) => (
            <group key={idx} position={[sx, 0.415, sz]}>
              {/* Knurled aluminum column */}
              <mesh castShadow receiveShadow>
                <cylinderGeometry args={[0.048, 0.048, 0.73, 12]} />
                <meshStandardMaterial
                  color={isDimmed ? '#552222' : '#dc2626'}
                  roughness={0.28}
                  metalness={0.82}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
              {/* Bottom & Top M3 hex socket cap screws */}
              <mesh position={[0, -0.42, 0]} castShadow>
                <cylinderGeometry args={[0.055, 0.055, 0.04, 6]} />
                <meshStandardMaterial
                  color="#94a3b8"
                  roughness={0.25}
                  metalness={0.9}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
              <mesh position={[0, 0.44, 0]} castShadow>
                <cylinderGeometry args={[0.055, 0.055, 0.04, 6]} />
                <meshStandardMaterial
                  color="#94a3b8"
                  roughness={0.25}
                  metalness={0.9}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
            </group>
          ))}

          {/* 4x M3 Center Stack Bolts + Silicone Vibration-Damping Grommets */}
          {STACK_BOLT_POSITIONS.map(([bx, bz], idx) => (
            <group key={idx} position={[bx, 0.34, bz]}>
              {/* Threaded M3 steel stud */}
              <mesh castShadow>
                <cylinderGeometry args={[0.022, 0.022, 0.62, 10]} />
                <meshStandardMaterial
                  color="#64748b"
                  roughness={0.3}
                  metalness={0.9}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
              {/* Lower silicone grommet (ESC level) */}
              <mesh position={[0, -0.12, 0]}>
                <torusGeometry args={[0.042, 0.022, 10, 16]} />
                <meshStandardMaterial
                  color="#0ea5e9"
                  roughness={0.75}
                  metalness={0.05}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
              {/* Upper silicone grommet (FC level) */}
              <mesh position={[0, 0.14, 0]}>
                <torusGeometry args={[0.042, 0.022, 10, 16]} />
                <meshStandardMaterial
                  color="#0ea5e9"
                  roughness={0.75}
                  metalness={0.05}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
              {/* Top nylon locknut */}
              <mesh position={[0, 0.31, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 0.04, 6]} />
                <meshStandardMaterial
                  color="#1e293b"
                  roughness={0.45}
                  metalness={0.6}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </InteractivePartGroup>
  );
}
