'use client';

import React from 'react';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

export function ReceiverPart(props: PartInteractionProps) {
  return (
    <InteractivePartGroup {...props} tooltipOffset={[-0.25, 0.35, 0]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* Compact ELRS Nano RX PCB */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.24, 0.04, 0.34]} />
            <meshStandardMaterial
              color={isDimmed ? '#1e293b' : '#0f172a'}
              roughness={0.5}
              metalness={0.25}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* SX1280 2.4GHz LoRa RF Transceiver IC */}
          <mesh position={[0, 0.032, 0.03]} castShadow>
            <boxGeometry args={[0.12, 0.025, 0.12]} />
            <meshStandardMaterial
              color="#334155"
              roughness={0.35}
              metalness={0.5}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Link Status LED (Cyan pulse) */}
          <mesh position={[0.06, 0.03, -0.1]}>
            <boxGeometry args={[0.03, 0.018, 0.03]} />
            <meshStandardMaterial
              color="#06b6d4"
              emissive="#06b6d4"
              emissiveIntensity={1.8}
            />
          </mesh>

          {/* Coaxial Pigtail Lead out to Left */}
          <mesh position={[-0.18, 0, -0.02]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.014, 0.014, 0.22, 10]} />
            <meshStandardMaterial
              color="#334155"
              roughness={0.65}
              metalness={0.2}
            />
          </mesh>

          {/* 2.4 GHz Immortal-T Dipole Antenna */}
          <group position={[-0.3, 0, -0.02]}>
            {/* Central rubberized feed housing */}
            <mesh castShadow>
              <boxGeometry args={[0.07, 0.07, 0.12]} />
              <meshStandardMaterial
                color="#06b6d4"
                roughness={0.5}
                metalness={0.15}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* T-Dipole Horizontal Radiating Elements (along Z) */}
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.016, 0.016, 0.72, 10]} />
              <meshStandardMaterial
                color="#1e293b"
                roughness={0.55}
                metalness={0.35}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* End caps */}
            {[-0.36, 0.36].map((ez, idx) => (
              <mesh key={idx} position={[0, 0, ez]}>
                <sphereGeometry args={[0.022, 10, 10]} />
                <meshStandardMaterial color="#06b6d4" roughness={0.4} />
              </mesh>
            ))}
          </group>
        </group>
      )}
    </InteractivePartGroup>
  );
}
