'use client';

import React, { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { DRONE_PARTS, DronePartId } from '@/data/droneParts';
import type { CameraPreset } from '@/components/drone/DroneScene';
import { TopHudBar } from '@/components/ui/TopHudBar';
import { PartsSidebar } from '@/components/ui/PartsSidebar';
import { InspectorPanel } from '@/components/ui/InspectorPanel';
import { ControlDock } from '@/components/ui/ControlDock';

const DroneScene = dynamic(
  () => import('@/components/drone/DroneScene').then((mod) => mod.DroneScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#090d14] text-slate-400">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
          <span className="font-mono text-xs uppercase tracking-widest">
            Initializing 3D Viewport...
          </span>
        </div>
      </div>
    ),
  }
);

export function DroneExplorerApp() {
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [selectedPart, setSelectedPart] = useState<DronePartId | null>(null);
  const [hoveredPart, setHoveredPart] = useState<DronePartId | null>(null);

  const [buildMode, setBuildMode] = useState(false);
  const [currentBuildStep, setCurrentBuildStep] = useState(0);

  const [autoRotate, setAutoRotate] = useState(false);
  const [spinProps, setSpinProps] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('isometric');
  const [cameraTrigger, setCameraTrigger] = useState(0);
  const [isDark, setIsDark] = useState(true);

  const handleToggleBuildMode = useCallback((enabled: boolean) => {
    setBuildMode(enabled);
    if (enabled) {
      setCurrentBuildStep(0);
      setSelectedPart(null);
      setSpinProps(false);
      setCameraPreset('isometric');
      setCameraTrigger((c) => c + 1);
    } else {
      setCurrentBuildStep(11);
    }
  }, []);

  const handleBuildStepChange = useCallback((step: number) => {
    setCurrentBuildStep(step);
    const stepPart = DRONE_PARTS.find((p) => p.buildStep === step);
    setSelectedPart(stepPart ? stepPart.id : null);
  }, []);

  const handleSelectPart = useCallback(
    (id: DronePartId | null) => {
      setSelectedPart(id);
      if (id && buildMode) {
        const part = DRONE_PARTS.find((p) => p.id === id);
        if (part && part.buildStep > currentBuildStep) {
          setCurrentBuildStep(part.buildStep);
        }
      }
    },
    [buildMode, currentBuildStep]
  );

  const handleSelectCameraPreset = useCallback((preset: CameraPreset) => {
    setCameraPreset(preset);
    setCameraTrigger((c) => c + 1);
  }, []);

  const handleResetView = useCallback(() => {
    setSelectedPart(null);
    setAutoRotate(false);
    setCameraPreset('isometric');
    setCameraTrigger((c) => c + 1);
    if (!buildMode) {
      setExplodeFactor(0);
    }
  }, [buildMode]);

  // Keyboard shortcuts: Esc to deselect, Arrow keys in Build Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPart(null);
      } else if (buildMode && e.key === 'ArrowRight') {
        handleBuildStepChange(Math.min(11, currentBuildStep + 1));
      } else if (buildMode && e.key === 'ArrowLeft') {
        handleBuildStepChange(Math.max(0, currentBuildStep - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [buildMode, currentBuildStep, handleBuildStepChange]);

  return (
    <main
      className={`relative h-screen w-screen overflow-hidden select-none transition-colors duration-300 ${
        isDark ? 'bg-[#090d14] text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      {/* Full-Viewport 3D WebGL Canvas */}
      <div className="absolute inset-0">
        <DroneScene
          explodeFactor={explodeFactor}
          selectedPart={selectedPart}
          hoveredPart={hoveredPart}
          onSelectPart={handleSelectPart}
          onHoverPart={setHoveredPart}
          buildMode={buildMode}
          currentBuildStep={currentBuildStep}
          autoRotate={autoRotate}
          spinProps={spinProps}
          cameraPreset={cameraPreset}
          cameraTrigger={cameraTrigger}
          isDark={isDark}
        />
      </div>

      {/* Top Engineering HUD Header */}
      <TopHudBar
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        explodeFactor={explodeFactor}
        buildMode={buildMode}
        currentBuildStep={currentBuildStep}
      />

      {/* Left Collapsible Parts List & Subsystem Filter */}
      <PartsSidebar
        selectedPart={selectedPart}
        hoveredPart={hoveredPart}
        onSelectPart={(id) => handleSelectPart(id)}
        onHoverPart={setHoveredPart}
        buildMode={buildMode}
        currentBuildStep={currentBuildStep}
        isDark={isDark}
      />

      {/* Right Glassmorphic Component Inspector */}
      <InspectorPanel
        selectedPart={selectedPart}
        onClose={() => setSelectedPart(null)}
        onFocusPart={(id) => {
          setSelectedPart(null);
          setTimeout(() => setSelectedPart(id), 10);
        }}
        isDark={isDark}
      />

      {/* Bottom Floating Control Dock + Step-by-Step Build Guide */}
      <ControlDock
        explodeFactor={explodeFactor}
        onExplodeChange={setExplodeFactor}
        buildMode={buildMode}
        onToggleBuildMode={handleToggleBuildMode}
        currentBuildStep={currentBuildStep}
        onBuildStepChange={handleBuildStepChange}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => setAutoRotate((a) => !a)}
        spinProps={spinProps}
        onToggleSpinProps={() => setSpinProps((s) => !s)}
        cameraPreset={cameraPreset}
        onSelectCameraPreset={handleSelectCameraPreset}
        onResetView={handleResetView}
        isDark={isDark}
      />
    </main>
  );
}
