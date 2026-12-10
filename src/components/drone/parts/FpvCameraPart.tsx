'use client';

import React from 'react';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

const CAMERA_TILT_RAD = (-20 * Math.PI) / 180; // 20° upward pitch toward +Z

export function FpvCameraPart(props: PartInteractionProps) {
  return (
    <InteractivePartGroup {...props} tooltipOffset={[0, 0.4, 0.25]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* Left & Right CNC Aluminum Gimbal Side Brackets */}
          {[-0.24, 0.24].map((bx, idx) => (
            <mesh key={idx} position={[bx, 0, -0.06]} castShadow receiveShadow>
              <boxGeometry args={[0.05, 0.44, 0.32]} />
              <meshStandardMaterial
                color={isDimmed ? '#334155' : '#64748b'}
                roughness={0.28}
                metalness={0.85}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          ))}

          {/* Tilted 20° Micro Camera Housing + Lens Assembly */}
          <group rotation={[CAMERA_TILT_RAD, 0, 0]}>
            {/* 19x19mm Anodized Camera Cube */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.42, 0.42, 0.34]} />
              <meshStandardMaterial
                color={isDimmed ? '#1e293b' : '#181f2c'}
                roughness={0.35}
                metalness={0.68}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>

            {/* Accent Trim Bezel */}
            <mesh position={[0, 0, 0.175]}>
              <boxGeometry args={[0.38, 0.38, 0.02]} />
              <meshStandardMaterial
                color="#6366f1"
                roughness={0.3}
                metalness={0.7}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>

            {/* Stepped Metallic Lens Barrel */}
            <mesh
              position={[0, 0, 0.25]}
              rotation={[Math.PI / 2, 0, 0]}
              castShadow
            >
              <cylinderGeometry args={[0.145, 0.16, 0.16, 24]} />
              <meshStandardMaterial
                color="#0f172a"
                roughness={0.26}
                metalness={0.86}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>

            {/* Knurled Focus Lock Ring */}
            <mesh position={[0, 0, 0.24]}>
              <torusGeometry args={[0.155, 0.016, 10, 24]} />
              <meshStandardMaterial
                color="#94a3b8"
                roughness={0.22}
                metalness={0.92}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>

            {/* Multi-Coated Glossy Fisheye Glass Lens Element */}
            <mesh position={[0, 0, 0.32]} scale={[1, 1, 0.45]}>
              <sphereGeometry args={[0.125, 24, 16]} />
              <meshPhysicalMaterial
                color="#1e1b4b"
                roughness={0.05}
                metalness={0.15}
                clearcoat={1.0}
                clearcoatRoughness={0.04}
                reflectivity={1.0}
                emissive="#4f46e5"
                emissiveIntensity={0.25 + emissiveIntensity}
              />
            </mesh>

            {/* Rear 3-Pin JST-SH Connector */}
            <mesh position={[0, -0.08, -0.19]}>
              <boxGeometry args={[0.14, 0.07, 0.06]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.5} />
            </mesh>
          </group>
        </group>
      )}
    </InteractivePartGroup>
  );
}
