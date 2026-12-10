'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { MOTOR_POSITIONS } from '@/data/droneParts';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

interface PropellersPartProps extends PartInteractionProps {
  spinProps: boolean;
}

function createBladeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0.08, -0.045);
  shape.bezierCurveTo(0.32, -0.14, 0.78, -0.12, 1.05, -0.025);
  shape.quadraticCurveTo(1.12, 0, 1.06, 0.045);
  shape.bezierCurveTo(0.76, 0.11, 0.3, 0.09, 0.08, 0.045);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  geom.rotateX(-Math.PI / 2);
  geom.translate(0, -0.009, 0);
  return geom;
}

export function PropellersPart({ spinProps, ...props }: PropellersPartProps) {
  const propGroupRefs = useRef<Array<THREE.Group | null>>([]);
  const spinRefs = useRef<Array<THREE.Group | null>>([]);
  const bladeGeom = useMemo(() => createBladeGeometry(), []);

  const snapRef = useRef(
    !props.buildMode || props.currentBuildStep >= 11 ? 1 : 0
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const visible = !props.buildMode || props.currentBuildStep >= 11;
    snapRef.current = THREE.MathUtils.damp(
      snapRef.current,
      visible ? 1 : 0,
      6.5,
      delta
    );
    const ef = props.buildMode ? 1 - snapRef.current : props.explodeFactor;

    MOTOR_POSITIONS.forEach((m, idx) => {
      const grp = propGroupRefs.current[idx];
      if (grp) {
        const radialScale = 1 + ef * 0.42;
        const targetX = m.x * radialScale;
        const targetY = 0.56 + ef * 1.25;
        const targetZ = m.z * radialScale;
        grp.position.x = THREE.MathUtils.damp(grp.position.x, targetX, 7.5, delta);
        grp.position.y = THREE.MathUtils.damp(grp.position.y, targetY, 7.5, delta);
        grp.position.z = THREE.MathUtils.damp(grp.position.z, targetZ, 7.5, delta);
      }

      const spinner = spinRefs.current[idx];
      if (spinner && spinProps) {
        const dir = m.isCW ? -1 : 1;
        spinner.rotation.y += dir * delta * 18;
      }
    });
  });

  return (
    <InteractivePartGroup
      {...props}
      customExplode
      tooltipOffset={[1.3, 1.05, 1.3]}
    >
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {MOTOR_POSITIONS.map((m, idx) => {
            const bladeColor = isDimmed
              ? '#475569'
              : m.isFront
                ? '#f97316' // Vibrant Orange for Front propellers
                : '#0ea5e9'; // Tactical Cyan for Rear propellers
            const pitchAngle = m.isCW ? 0.22 : -0.22;
            const initialYaw = idx * 0.65 + 0.35;

            return (
              <group
                key={m.id}
                ref={(el) => {
                  propGroupRefs.current[idx] = el;
                }}
                position={[m.x, 0.56, m.z]}
              >
                <group
                  ref={(el) => {
                    spinRefs.current[idx] = el;
                  }}
                  rotation={[0, initialYaw, 0]}
                >
                  {/* Central Polycarbonate Hub */}
                  <mesh castShadow receiveShadow>
                    <cylinderGeometry args={[0.115, 0.125, 0.085, 20]} />
                    <meshStandardMaterial
                      color={bladeColor}
                      roughness={0.28}
                      metalness={0.15}
                      emissive={emissive}
                      emissiveIntensity={emissiveIntensity}
                    />
                  </mesh>

                  {/* Blade 1 */}
                  <mesh
                    geometry={bladeGeom}
                    rotation={[pitchAngle, 0, 0]}
                    castShadow
                    receiveShadow
                  >
                    <meshStandardMaterial
                      color={bladeColor}
                      roughness={0.24}
                      metalness={0.12}
                      transparent
                      opacity={0.94}
                      emissive={emissive}
                      emissiveIntensity={emissiveIntensity}
                    />
                  </mesh>

                  {/* Blade 2 (180° opposed) */}
                  <mesh
                    geometry={bladeGeom}
                    rotation={[pitchAngle, Math.PI, 0]}
                    castShadow
                    receiveShadow
                  >
                    <meshStandardMaterial
                      color={bladeColor}
                      roughness={0.24}
                      metalness={0.12}
                      transparent
                      opacity={0.94}
                      emissive={emissive}
                      emissiveIntensity={emissiveIntensity}
                    />
                  </mesh>

                  {/* Anodized M5 Flanged Locknut Hub Cap */}
                  <mesh position={[0, 0.068, 0]} castShadow>
                    <cylinderGeometry args={[0.055, 0.072, 0.055, 6]} />
                    <meshStandardMaterial
                      color={m.isCW ? '#e2e8f0' : '#1e293b'}
                      roughness={0.22}
                      metalness={0.9}
                      emissive={emissive}
                      emissiveIntensity={emissiveIntensity}
                    />
                  </mesh>
                </group>
              </group>
            );
          })}
        </group>
      )}
    </InteractivePartGroup>
  );
}
