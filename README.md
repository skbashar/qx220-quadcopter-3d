# QX-220 Mini Quadcopter — 3D Assembly & Exploded-View Explorer

An interactive, engineering-grade 3D mini quadcopter (**Model: QX-220**) visualizer built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js**, **React Three Fiber**, **@react-three/drei**, and **Framer Motion**.

## Features

- **11 Procedural 3D Drone Components** (zero external `.glb` or HDRI dependencies; procedural 3K twill carbon fiber & PCB trace PBR textures):
  1. Carbon Fiber X-Frame (Bottom plate, 4 chamfered arms, independently lifting top plate)
  2. Landing Skids, 7075 Aluminum Standoffs & Silicone Vibration Grommets
  3. 4-in-1 45A Brushless ESC with 1000µF Low-ESR Capacitor
  4. F722 Flight Controller (STM32 MCU, ICM Gyro, BMP280 Barometer, USB-C)
  5. 4x 2207 2450KV Brushless DC Motors (12-pole copper coil stators & ventilated titanium bells)
  6. 19mm Micro FPV Camera & 20° CNC Gimbal Mount
  7. 5.8 GHz VTX & Vertical Coaxial Dipole Antenna
  8. ExpressLRS 2.4 GHz Nano Receiver & T-Antenna
  9. M10 GPS & Magnetometer Rear Mast Pod
  10. 4S 1500mAh LiPo Battery, XT60 Connector & Kevlar Velcro Strap
  11. 4x Aerodynamic Propellers (2 CW / 2 CCW, color-coded Orange Front / Cyan Rear)
- **Exploded-View Explorer:** Smooth `0%–100%` exploded slider + one-click **Assemble All** and **Explode All**.
- **Interactive Part Inspector:** Hover tooltips, click-to-focus camera transitions, technical specs, engineering role, and wiring connections.
- **Step-by-Step Build Guide (`Step 0` → `Step 11`):** Start from an empty workbench and snap each component into place sequentially.
- **Parts Manifest Sidebar & Camera Presets:** Subsystem filtering, `Iso / Top / Front / Side` camera presets, Auto-Rotate, Spin Props bench test, and Dark/Light HUD theme.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
