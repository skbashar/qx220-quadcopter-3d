'use client';

import React, { useMemo } from 'react';
import { getPcbTraceTexture } from '@/lib/proceduralTextures';
import { InteractivePartGroup, PartInteractionProps } from './InteractivePartGroup';

export function FlightControllerPart(props: PartInteractionProps) {
  const pcbMap = useMemo(() => getPcbTraceTexture('#0b192c', '#163557'), []);

  return (
    <InteractivePartGroup {...props} tooltipOffset={[0, 0.34, 0]}>
      {({ emissive, emissiveIntensity, isDimmed }) => (
        <group>
          {/* Main F722 Flight Controller PCB */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.8, 0.046, 0.8]} />
            <meshStandardMaterial
              map={pcbMap}
              color={isDimmed ? '#1e293b' : '#ffffff'}
              roughness={0.52}
              metalness={0.2}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* STM32F722 Main MCU Chip (rotated 45 deg like real FCs) */}
          <mesh
            position={[0, 0.042, -0.02]}
            rotation={[0, Math.PI / 4, 0]}
            castShadow
          >
            <boxGeometry args={[0.24, 0.036, 0.24]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.38}
              metalness={0.32}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* ICM-42688-P Gyro IMU Sensor */}
          <mesh position={[0, 0.038, 0.22]} castShadow>
            <boxGeometry args={[0.095, 0.026, 0.095]} />
            <meshStandardMaterial
              color="#1e293b"
              roughness={0.35}
              metalness={0.5}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Printed Forward Direction Arrow Indicator on PCB */}
          <mesh position={[0, 0.027, 0.33]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.045, 3]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={0.65}
              roughness={0.3}
            />
          </mesh>

          {/* Bosch BMP280 Metallic Barometer Canister */}
          <mesh position={[-0.22, 0.04, 0.14]} castShadow>
            <boxGeometry args={[0.085, 0.032, 0.085]} />
            <meshStandardMaterial
              color="#cbd5e1"
              roughness={0.18}
              metalness={0.95}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          {/* Side-Mounted USB-C Port (+X Edge) */}
          <group position={[0.37, 0.046, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.14, 0.065, 0.18]} />
              <meshStandardMaterial
                color="#cbd5e1"
                roughness={0.2}
                metalness={0.94}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Dark USB-C receptacle opening */}
            <mesh position={[0.071, 0, 0]}>
              <boxGeometry args={[0.006, 0.036, 0.125]} />
              <meshStandardMaterial color="#020617" roughness={0.8} />
            </mesh>
          </group>

          {/* Bootloader Tactile Push Button */}
          <mesh position={[-0.24, 0.042, -0.18]}>
            <cylinderGeometry args={[0.035, 0.035, 0.03, 12]} />
            <meshStandardMaterial
              color="#f8fafc"
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>

          {/* Gold UART Solder Pads along left & rear edges */}
          {[-0.24, -0.14, -0.04, 0.06, 0.16].map((offset, idx) => (
            <mesh key={idx} position={[-0.36, 0.026, offset]}>
              <boxGeometry args={[0.055, 0.008, 0.048]} />
              <meshStandardMaterial
                color="#eab308"
                roughness={0.22}
                metalness={0.92}
              />
            </mesh>
          ))}

          {/* Status Telemetry LEDs (Power Blue + Gyro Green) */}
          <mesh position={[0.24, 0.034, 0.24]}>
            <boxGeometry args={[0.04, 0.018, 0.025]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={1.6}
            />
          </mesh>
          <mesh position={[0.18, 0.034, 0.24]}>
            <boxGeometry args={[0.04, 0.018, 0.025]} />
            <meshStandardMaterial
              color="#22c55e"
              emissive="#22c55e"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      )}
    </InteractivePartGroup>
  );
}
