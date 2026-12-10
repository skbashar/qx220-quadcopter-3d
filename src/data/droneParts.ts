export type SubsystemCategory =
  | 'Frame'
  | 'Propulsion'
  | 'Electronics'
  | 'Power'
  | 'Navigation';

export type DronePartId =
  | 'frame'
  | 'landing-gear'
  | 'motors'
  | 'propellers'
  | 'esc'
  | 'fc'
  | 'fpv-camera'
  | 'vtx'
  | 'receiver'
  | 'battery'
  | 'gps';

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface DronePartData {
  id: DronePartId;
  name: string;
  shortName: string;
  category: SubsystemCategory;
  buildStep: number; // 1 to 11
  assemblyNote: string;
  role: string;
  howItWorks: string;
  specs: TechnicalSpec[];
  connections: string[];
  assembledPosition: [number, number, number];
  explodedOffset: [number, number, number];
  cameraTarget: [number, number, number];
  cameraPosition: [number, number, number];
  accentColor: string;
}

export const CATEGORY_COLORS: Record<SubsystemCategory, string> = {
  Frame: '#94a3b8',
  Propulsion: '#f97316',
  Electronics: '#38bdf8',
  Power: '#eab308',
  Navigation: '#10b981',
};

export const DRONE_PARTS: DronePartData[] = [
  {
    id: 'frame',
    name: 'Carbon Fiber X-Frame',
    shortName: 'X-Frame Chassis',
    category: 'Frame',
    buildStep: 1,
    assemblyNote:
      'Start with the 3K twill carbon fiber bottom plate and four 4mm unibody arms—the rigid structural backbone of the quadcopter.',
    role: 'Primary structural chassis carrying all electronics, propulsion, and impact loads.',
    howItWorks:
      'The true-X geometry places all four motors equidistant from the center of gravity for balanced pitch and roll authority. Woven 3K carbon fiber delivers extreme stiffness-to-weight ratio while minimizing harmonic frame resonance that would confuse the flight gyro.',
    specs: [
      { label: 'Material', value: 'T700 3K Carbon Fiber' },
      { label: 'Wheelbase', value: '220 mm (True-X)' },
      { label: 'Arm Thickness', value: '4.0 mm' },
      { label: 'Plates', value: '2.0 mm Bottom / 1.5 mm Top' },
      { label: 'Dry Weight', value: '78 g' },
    ],
    connections: [
      '4x M3 aluminum standoffs link bottom & top plates',
      '30.5×30.5 mm center pattern mounts ESC & FC stack',
      '16×16 mm arm tip patterns mount the 4 BLDC motors',
    ],
    assembledPosition: [0, 0, 0],
    explodedOffset: [0, 0, 0],
    cameraTarget: [0, 0.25, 0],
    cameraPosition: [3.6, 2.5, 4.0],
    accentColor: '#94a3b8',
  },
  {
    id: 'landing-gear',
    name: 'Landing Skids, Standoffs & Grommets',
    shortName: 'Skids & Standoffs',
    category: 'Frame',
    buildStep: 2,
    assemblyNote:
      'Install the 4x TPU landing skids under each arm tip, 4x anodized M3 standoffs, and silicone vibration-damping grommets on the center stack bolts.',
    role: 'Protects arm tips on touchdown, spaces the top plate, and isolates flight sensors from motor vibration.',
    howItWorks:
      '7075-T6 aluminum standoffs create a rigid 28mm protective electronics cage between the bottom and top plates. Soft silicone grommets absorb high-frequency micro-vibrations before they reach the flight controller gyro.',
    specs: [
      { label: 'Standoffs', value: '4x M3 × 28 mm 7075-Al' },
      { label: 'Skids', value: '95A TPU Impact Pads' },
      { label: 'Damping', value: 'Silicone M3 Grommets' },
      { label: 'Hardware', value: '12.9 Grade Black Steel' },
      { label: 'Total Weight', value: '18 g' },
    ],
    connections: [
      'Standoffs bolt directly between bottom & top plates',
      'Rubber grommets isolate ESC & FC on central M3 bolts',
      'Skids clamp beneath the 4 motor arm tips',
    ],
    assembledPosition: [0, 0, 0],
    explodedOffset: [0, -1.15, 0],
    cameraTarget: [0, -0.1, 0],
    cameraPosition: [3.4, 1.3, 3.8],
    accentColor: '#ef4444',
  },
  {
    id: 'esc',
    name: '4-in-1 Brushless ESC (45A)',
    shortName: '4-in-1 ESC',
    category: 'Electronics',
    buildStep: 3,
    assemblyNote:
      'Slide the 4-in-1 ESC onto the damped center M3 stack bolts with battery pads facing the rear, and mount the low-ESR filter capacitor.',
    role: 'Converts DC battery power into three-phase AC pulses to precisely control all four motor speeds.',
    howItWorks:
      'Four independent 3-phase MOSFET H-bridges switch high current rapidly in response to DShot600 digital throttle signals from the Flight Controller. A 1000µF low-ESR capacitor suppresses voltage spikes from active braking.',
    specs: [
      { label: 'Continuous Current', value: '45A × 4 (55A Burst)' },
      { label: 'Input Voltage', value: '3S–6S LiPo (11.1–25.2V)' },
      { label: 'Protocol', value: 'DShot600 / Bidirectional' },
      { label: 'Firmware', value: 'BLHeli_32 / AM32' },
      { label: 'Filter Cap', value: '35V 1000µF Low-ESR' },
    ],
    connections: [
      'Battery +/- pads → XT60 main LiPo lead',
      '12 motor solder pads (3 per corner) → 4x BLDC motors',
      '8-pin JST-SH harness → Flight Controller (VBAT, GND, Curr, M1–M4)',
    ],
    assembledPosition: [0, 0.22, 0],
    explodedOffset: [0, 0.55, 0],
    cameraTarget: [0, 0.25, 0],
    cameraPosition: [2.1, 1.6, 2.3],
    accentColor: '#10b981',
  },
  {
    id: 'fc',
    name: 'Flight Controller (F722 FC)',
    shortName: 'Flight Controller',
    category: 'Electronics',
    buildStep: 4,
    assemblyNote:
      'Stack the F722 Flight Controller directly above the 4-in-1 ESC, aligning the forward gyro arrow toward the nose, and connect the 8-pin stack harness.',
    role: 'The onboard brain running the PID stabilization loop, sensor fusion, OSD, and peripheral telemetry.',
    howItWorks:
      'An STM32F722 MCU samples the ICM-42688-P 6-axis IMU at up to 8 kHz, compares actual angular rates against pilot stick commands, and computes real-time PID corrections sent to the 4-in-1 ESC. Includes an onboard BMP280 barometer and USB-C tuning port.',
    specs: [
      { label: 'MCU', value: 'STM32F722RET6 (216 MHz)' },
      { label: 'IMU / Gyro', value: 'ICM-42688-P (SPI 8kHz)' },
      { label: 'Barometer', value: 'Bosch BMP280' },
      { label: 'Interfaces', value: 'USB-C, 5× UART, I2C, OSD' },
      { label: 'BEC Output', value: '5V / 2.5A & 9V / 2A' },
    ],
    connections: [
      '8-pin harness → 4-in-1 ESC (motor signals & power)',
      'UART1 → ELRS Receiver | UART2 → VTX SmartAudio',
      'UART4 + I2C → GPS & Compass | Video In/Out → FPV Cam & VTX',
    ],
    assembledPosition: [0, 0.48, 0],
    explodedOffset: [0, 1.05, 0],
    cameraTarget: [0, 0.5, 0],
    cameraPosition: [2.0, 1.75, 2.2],
    accentColor: '#38bdf8',
  },
  {
    id: 'motors',
    name: '4x Brushless DC Motors (2207 2450KV)',
    shortName: '4x BLDC Motors',
    category: 'Propulsion',
    buildStep: 5,
    assemblyNote:
      'Bolt one 2207 brushless motor onto each of the four arm tips using M3×7mm screws and route the 3 phase wires neatly to the ESC pads.',
    role: 'Generates rotational torque to spin the propellers with high efficiency and rapid throttle response.',
    howItWorks:
      'An outer titanium-alloy bell lined with curved N52H neodymium magnets rotates around a stationary 12-pole laminated stator wound with high-temp copper wire. Rapidly sequenced 3-phase currents create a rotating magnetic field.',
    specs: [
      { label: 'Stator Size', value: '2207 (22mm Ø × 7mm H)' },
      { label: 'KV Rating', value: '2450 KV (4S Optimized)' },
      { label: 'Configuration', value: '12N14P N52H Arc Magnets' },
      { label: 'Max Thrust', value: '~1,450 g per motor' },
      { label: 'Weight', value: '31.5 g each (126 g total)' },
    ],
    connections: [
      '3 silicone phase wires per motor → 4-in-1 ESC corner pads',
      '4x M3 base bolts → Carbon fiber arm tips',
      'M5 threaded steel shaft → Propeller hub & locknut',
    ],
    assembledPosition: [0, 0, 0],
    explodedOffset: [0, 0.45, 0],
    cameraTarget: [1.2, 0.35, 1.2],
    cameraPosition: [3.2, 1.9, 3.4],
    accentColor: '#d97706',
  },
  {
    id: 'fpv-camera',
    name: 'FPV Micro Camera & 20° Gimbal Mount',
    shortName: 'FPV Camera',
    category: 'Navigation',
    buildStep: 6,
    assemblyNote:
      'Mount the 19mm FPV micro camera between the front aluminum side brackets, pitched upward at a 20° cruise angle.',
    role: 'Captures low-latency wide-angle live video for First-Person View piloting.',
    howItWorks:
      'A 1/3-inch CMOS starlight sensor behind a 2.1mm multi-coated wide-angle glass lens outputs ultra-low-latency (<5 ms) video to the Flight Controller OSD chip. The 20° uptilt aligns the horizon naturally when the quad pitches forward in flight.',
    specs: [
      { label: 'Sensor', value: '1/3" 1200TVL Starlight CMOS' },
      { label: 'Lens / FOV', value: '2.1 mm Glass / 155° FOV' },
      { label: 'Mount Tilt', value: '20° Fixed-Angle Bracket' },
      { label: 'Latency', value: '< 4.5 ms Ultra-Low' },
      { label: 'Input Power', value: '5V–36V DC (from FC)' },
    ],
    connections: [
      '3-pin JST-SH (5V, GND, Video) → Flight Controller CAM pad',
      'Side M2 bolts → Front anodized gimbal brackets',
    ],
    assembledPosition: [0, 0.42, 0.82],
    explodedOffset: [0, 0.25, 1.35],
    cameraTarget: [0, 0.42, 0.85],
    cameraPosition: [1.6, 1.15, 2.75],
    accentColor: '#8b5cf6',
  },
  {
    id: 'vtx',
    name: '5.8 GHz VTX & Dipole Antenna',
    shortName: 'VTX & Antenna',
    category: 'Navigation',
    buildStep: 7,
    assemblyNote:
      'Secure the 5.8 GHz Video Transmitter in the rear bay and attach the vertical coaxial dipole antenna clear of carbon shielding.',
    role: 'Transmits the live OSD-overlaid video feed wirelessly to the pilot’s FPV goggles.',
    howItWorks:
      'Modulates the composite or digital video stream from the Flight Controller onto selectable 5.8 GHz ISM channels (25 mW to 800 mW). The elevated omnidirectional dipole antenna radiates an even donut-shaped RF pattern.',
    specs: [
      { label: 'Frequency', value: '5.8 GHz (40 Channels)' },
      { label: 'RF Output', value: '25 / 200 / 500 / 800 mW' },
      { label: 'Control', value: 'SmartAudio / Tramp' },
      { label: 'Antenna', value: 'MMCX Linear Dipole (2.2 dBi)' },
      { label: 'Input Power', value: '9V Filtered BEC' },
    ],
    connections: [
      '4-pin harness (9V, GND, Video, TX) → Flight Controller',
      'MMCX brass coaxial port → 5.8 GHz Dipole Antenna',
    ],
    assembledPosition: [0, 0.42, -0.78],
    explodedOffset: [0, 0.35, -1.35],
    cameraTarget: [0, 0.6, -0.8],
    cameraPosition: [2.0, 1.6, -2.9],
    accentColor: '#ec4899',
  },
  {
    id: 'receiver',
    name: 'ELRS 2.4 GHz Nano Receiver',
    shortName: 'ELRS Nano RX',
    category: 'Electronics',
    buildStep: 8,
    assemblyNote:
      'Mount the ExpressLRS 2.4 GHz Nano RX on the left avionics deck and orient its T-antenna away from carbon plates for maximum range.',
    role: 'Receives low-latency pilot stick commands and sends link-quality telemetry back to the radio.',
    howItWorks:
      'Uses LoRa spread-spectrum modulation on 2.4 GHz at packet rates up to 500 Hz, streaming CRSF serial frames to the Flight Controller UART with multi-kilometer link reliability.',
    specs: [
      { label: 'Protocol', value: 'ExpressLRS 2.4 GHz (CRSF)' },
      { label: 'Refresh Rate', value: '50 Hz – 500 Hz' },
      { label: 'Antenna', value: '2.4 GHz T-Dipole (IPEX)' },
      { label: 'Telemetry Power', value: '100 mW Return Link' },
      { label: 'Weight', value: '1.8 g (with antenna)' },
    ],
    connections: [
      '4 wires (5V, GND, TX, RX) → Flight Controller UART1',
      'IPEX U.FL socket → External 2.4 GHz T-Antenna',
    ],
    assembledPosition: [-0.56, 0.36, -0.1],
    explodedOffset: [-1.45, 0.35, 0],
    cameraTarget: [-0.6, 0.36, -0.1],
    cameraPosition: [-2.6, 1.25, 1.7],
    accentColor: '#06b6d4',
  },
  {
    id: 'gps',
    name: 'M10 GPS & Magnetometer Pod',
    shortName: 'GPS & Compass',
    category: 'Navigation',
    buildStep: 9,
    assemblyNote:
      'Attach the rear elevated GPS/Compass pod to the rear top-plate mount, keeping the ceramic patch antenna skyward and clear of power wires.',
    role: 'Provides satellite position, ground speed, altitude, and magnetic heading for Return-to-Home.',
    howItWorks:
      'An M10 multi-constellation GNSS receiver simultaneously tracks GPS, Galileo, and BeiDou satellites via a tuned ceramic patch antenna, while an integrated QMC5883L compass provides heading reference.',
    specs: [
      { label: 'GNSS Chip', value: 'u-blox M10 (10th Gen)' },
      { label: 'Constellations', value: 'GPS + Galileo + BeiDou' },
      { label: 'Compass', value: 'QMC5883L 3-Axis Mag' },
      { label: 'Update Rate', value: '10 Hz (UART + I2C)' },
      { label: 'Weight', value: '11.5 g (with TPU mast)' },
    ],
    connections: [
      'UART4 (TX/RX, 5V, GND) → Flight Controller GPS port',
      'I2C (SDA/SCL) → Flight Controller Compass bus',
    ],
    assembledPosition: [-0.18, 1.06, -0.96],
    explodedOffset: [0, 1.55, -1.15],
    cameraTarget: [-0.18, 1.1, -0.96],
    cameraPosition: [-2.0, 2.0, -2.8],
    accentColor: '#10b981',
  },
  {
    id: 'battery',
    name: '4S 1500mAh LiPo Battery & Strap',
    shortName: '4S LiPo Battery',
    category: 'Power',
    buildStep: 10,
    assemblyNote:
      'Fasten the 4S LiPo pack onto the top plate with the Kevlar Velcro battery strap and route the yellow XT60 connector to the rear ESC lead.',
    role: 'High-discharge chemical energy storage powering all motors and onboard avionics.',
    howItWorks:
      'Four lithium-polymer pouch cells wired in series (4S = 14.8V nominal, 16.8V full) deliver burst currents exceeding 150A through heavy 12AWG silicone leads and a polarized XT60 connector.',
    specs: [
      { label: 'Configuration', value: '4S1P (14.8V Nominal)' },
      { label: 'Capacity', value: '1500 mAh (22.2 Wh)' },
      { label: 'Discharge Rate', value: '100C Continuous' },
      { label: 'Connectors', value: 'XT60 Main + JST-XH 4S' },
      { label: 'Weight', value: '175 g' },
    ],
    connections: [
      'Yellow XT60 plug → 4-in-1 ESC main power pigtail',
      'White 5-pin JST-XH → Balance charger only',
      'Velcro strap → Top carbon plate strap slots',
    ],
    assembledPosition: [0, 1.13, 0.08],
    explodedOffset: [0, 1.85, 0],
    cameraTarget: [0, 1.15, 0.08],
    cameraPosition: [2.6, 2.2, 2.7],
    accentColor: '#eab308',
  },
  {
    id: 'propellers',
    name: '4x Aerodynamic Propellers (2 CW / 2 CCW)',
    shortName: '4x Propellers',
    category: 'Propulsion',
    buildStep: 11,
    assemblyNote:
      'Install the 2 CW and 2 CCW propellers last (always with battery disconnected!)—orange blades on the front, cyan blades on the rear—and torque the M5 locknuts.',
    role: 'Converts motor shaft torque into downward air momentum (lift) and yaw torque.',
    howItWorks:
      'Twisted airfoil blades accelerate air downward to generate thrust. Spinning two diagonal pairs clockwise (CW) and the other two counter-clockwise (CCW) cancels net reaction torque; varying diagonal pair speeds yaws the aircraft.',
    specs: [
      { label: 'Geometry', value: '5.1" × 4.2" 2-Blade Airfoil' },
      { label: 'Rotation', value: '2× CW (FL, RR) / 2× CCW (FR, RL)' },
      { label: 'Material', value: 'Glass-Filled Polycarbonate' },
      { label: 'Color Code', value: 'Orange Front / Cyan Rear' },
      { label: 'Hub Mount', value: '5 mm Shaft + M5 Nyloc Nut' },
    ],
    connections: [
      'Keyed 5 mm hub → BLDC motor M5 shaft',
      'Anodized M5 flanged locknut secures blade against bell',
    ],
    assembledPosition: [0, 0, 0],
    explodedOffset: [0, 1.35, 0],
    cameraTarget: [0, 0.65, 0],
    cameraPosition: [3.8, 3.0, 4.1],
    accentColor: '#f97316',
  },
];

export const DRONE_PARTS_BY_ID: Record<DronePartId, DronePartData> = DRONE_PARTS.reduce(
  (acc, part) => {
    acc[part.id] = part;
    return acc;
  },
  {} as Record<DronePartId, DronePartData>
);

export const SUBSYSTEM_ORDER: SubsystemCategory[] = [
  'Frame',
  'Propulsion',
  'Electronics',
  'Navigation',
  'Power',
];

export const MOTOR_POSITIONS: Array<{
  id: string;
  label: string;
  x: number;
  z: number;
  isFront: boolean;
  isCW: boolean;
}> = [
  { id: 'M2', label: 'Front-Right (CCW)', x: 1.308, z: 1.308, isFront: true, isCW: false },
  { id: 'M4', label: 'Front-Left (CW)', x: -1.308, z: 1.308, isFront: true, isCW: true },
  { id: 'M1', label: 'Rear-Right (CW)', x: 1.308, z: -1.308, isFront: false, isCW: true },
  { id: 'M3', label: 'Rear-Left (CCW)', x: -1.308, z: -1.308, isFront: false, isCW: false },
];
