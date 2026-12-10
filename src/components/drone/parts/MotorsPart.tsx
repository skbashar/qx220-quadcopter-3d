'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { MOTOR_POSITIONS } from '@/data/droneParts';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

const COIL_ANGLES = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2);

export function MotorsPart(props: PartInteractionProps) {
  const motorRefs = useRef<Array<THREE.Group | null>>([]);
  const snapRef = useRef(
    !props.buildMode || props.currentBuildStep >= 5 ? 1 : 0
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const visible = !props.buildMode || props.currentBuildStep >= 5;
    snapRef.current = THREE.MathUtils.damp(
      snapRef.current,
      visible ? 1 : 0,
      6.5,
      delta
    );
    const ef = props.buildMode ? 1 - snapRef.current : props.explodeFactor;

    MOTOR_POSITIONS.forEach((m, idx) => {
      const ref = motorRefs.current[idx];
      if (!ref) return;
      const radialScale = 1 + ef * 0.42;
      const targetX = m.x * radialScale;
      const targetY = 0.05 + ef * 0.48;
      const targetZ = m.z * radialScale;

      ref.position.x = THREE.MathUtils.damp(ref.position.x, targetX, 7.5, delta);
      ref.position.y = THREE.MathUtils.damp(ref.position.y, targetY, 7.5, delta);
      ref.position.z = THREE.MathUtils.damp(ref.position.z, targetZ, 7.5, delta);
    });
  });

  return (
    <InteractivePartGroup
      {...props}
      customExplode
      tooltipOffset={[1.3, 0.85, 1.3]}
    >
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {MOTOR_POSITIONS.map((m, idx) => (
            <group
              key={m.id}
              ref={(el) => {
                motorRefs.current[idx] = el;
              }}
              position={[m.x, 0.05, m.z]}
            >
              {/* CNC Aluminum Base Flange */}
              <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.24, 0.25, 0.08, 24]} />
                <meshStandardMaterial
                  color={isDimmed ? '#334155' : '#475569'}
                  roughness={0.32}
                  metalness={0.85}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>

              {/* Laminated Stator Core */}
              <mesh position={[0, 0.2, 0]} castShadow>
                <cylinderGeometry args={[0.17, 0.17, 0.2, 18]} />
                <meshStandardMaterial
                  color="#334155"
                  roughness={0.5}
                  metalness={0.75}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>

              {/* 12-Pole Wound Metallic Copper Coils */}
              {COIL_ANGLES.map((ang, cIdx) => (
                <mesh
                  key={cIdx}
                  position={[Math.cos(ang) * 0.185, 0.2, Math.sin(ang) * 0.185]}
                  rotation={[0, -ang, 0]}
                >
                  <boxGeometry args={[0.06, 0.16, 0.055]} />
                  <meshStandardMaterial
                    color={isDimmed ? '#7c3f1c' : '#d97706'}
                    roughness={0.28}
                    metalness={0.92}
                    emissive={emissive}
                    emissiveIntensity={emissiveIntensity}
                  />
                </mesh>
              ))}

              {/* Outer Ventilated Titanium Bell Housing */}
              <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.265, 0.265, 0.26, 24, 1, true]} />
                <meshStandardMaterial
                  color={isDimmed ? '#1e293b' : '#273142'}
                  roughness={0.25}
                  metalness={0.88}
                  side={THREE.DoubleSide}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>

              {/* Machined Silver Chamfer Ring (Top & Bottom of Bell) */}
              <mesh position={[0, 0.37, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.255, 0.015, 8, 24]} />
                <meshStandardMaterial
                  color="#cbd5e1"
                  roughness={0.18}
                  metalness={0.95}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>

              {/* Bell Top Cap with Cooling Spokes */}
              <mesh position={[0, 0.385, 0]} castShadow>
                <cylinderGeometry args={[0.22, 0.26, 0.045, 24]} />
                <meshStandardMaterial
                  color={isDimmed ? '#1e293b' : '#1e293b'}
                  roughness={0.3}
                  metalness={0.85}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>

              {/* M5 Threaded Steel Prop Shaft */}
              <mesh position={[0, 0.52, 0]} castShadow>
                <cylinderGeometry args={[0.042, 0.042, 0.26, 14]} />
                <meshStandardMaterial
                  color="#e2e8f0"
                  roughness={0.2}
                  metalness={0.95}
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
