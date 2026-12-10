'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Expand,
  Fan,
  Hammer,
  Maximize2,
  Minimize2,
  RotateCcw,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { DRONE_PARTS } from '@/data/droneParts';
import { CameraPreset } from '@/components/drone/DroneScene';

interface ControlDockProps {
  explodeFactor: number;
  onExplodeChange: (val: number) => void;
  buildMode: boolean;
  onToggleBuildMode: (enabled: boolean) => void;
  currentBuildStep: number;
  onBuildStepChange: (step: number) => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  spinProps: boolean;
  onToggleSpinProps: () => void;
  cameraPreset: CameraPreset;
  onSelectCameraPreset: (preset: CameraPreset) => void;
  onResetView: () => void;
  isDark: boolean;
}

export function ControlDock({
  explodeFactor,
  onExplodeChange,
  buildMode,
  onToggleBuildMode,
  currentBuildStep,
  onBuildStepChange,
  autoRotate,
  onToggleAutoRotate,
  spinProps,
  onToggleSpinProps,
  cameraPreset,
  onSelectCameraPreset,
  onResetView,
  isDark,
}: ControlDockProps) {
  const currentStepPart =
    currentBuildStep > 0
      ? DRONE_PARTS.find((p) => p.buildStep === currentBuildStep)
      : null;

  const surfaceClass = isDark
    ? 'border-slate-700/60 bg-slate-950/80 text-slate-100'
    : 'border-slate-300/80 bg-white/85 text-slate-900';

  const subtleBtn = isDark
    ? 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white border-slate-800'
    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950 border-slate-200';

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-20 flex flex-col items-center gap-2.5">
      {/* Step-by-Step Build Guide Banner when Build Mode is active */}
      <AnimatePresence>
        {buildMode && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            className={`pointer-events-auto w-full max-w-2xl rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-xl ${surfaceClass}`}
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-400">
                  STEP {currentBuildStep} / 11
                </span>
                <span className="text-xs font-semibold">
                  {currentStepPart
                    ? currentStepPart.name
                    : 'Empty Workbench — Ready to Assemble'}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onBuildStepChange(Math.max(0, currentBuildStep - 1))}
                  disabled={currentBuildStep === 0}
                  className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors disabled:opacity-40 ${subtleBtn}`}
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <button
                  onClick={() =>
                    onBuildStepChange(Math.min(11, currentBuildStep + 1))
                  }
                  disabled={currentBuildStep === 11}
                  className="flex items-center gap-1 rounded-lg bg-sky-500 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-sky-400 disabled:opacity-40"
                >
                  {currentBuildStep === 0 ? 'Start Build' : 'Next'}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p
              className={`mb-2.5 text-xs leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {currentStepPart
                ? currentStepPart.assemblyNote
                : 'Click "Start Build" to snap each of the 11 spare components into place in authentic quadcopter build order.'}
            </p>

            {/* Step Progress Bar */}
            <div className="flex gap-1">
              {Array.from({ length: 11 }, (_, idx) => {
                const stepNum = idx + 1;
                const active = stepNum <= currentBuildStep;
                return (
                  <button
                    key={stepNum}
                    onClick={() => onBuildStepChange(stepNum)}
                    title={`Jump to Step ${stepNum}`}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      stepNum === currentBuildStep
                        ? 'bg-amber-400'
                        : active
                          ? 'bg-sky-400'
                          : isDark
                            ? 'bg-slate-800 hover:bg-slate-700'
                            : 'bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Control Dock */}
      <div
        className={`pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border px-3.5 py-2.5 shadow-2xl backdrop-blur-xl ${surfaceClass}`}
      >
        {/* Mode Switcher: Explorer vs Step-by-Step Build */}
        <div
          className={`flex rounded-xl p-1 ${
            isDark ? 'bg-slate-900' : 'bg-slate-100'
          }`}
        >
          <button
            onClick={() => onToggleBuildMode(false)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
              !buildMode
                ? 'bg-sky-500 text-white shadow-sm'
                : isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Explorer</span>
          </button>
          <button
            onClick={() => onToggleBuildMode(true)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
              buildMode
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Hammer className="h-3.5 w-3.5" />
            <span>Build Guide</span>
          </button>
        </div>

        {/* Exploded View Controls (Explorer Mode) */}
        {!buildMode && (
          <>
            <div
              className={`hidden h-6 w-px sm:block ${
                isDark ? 'bg-slate-800' : 'bg-slate-200'
              }`}
            />
            <div className="flex items-center gap-2">
              <button
                onClick={() => onExplodeChange(0)}
                className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${subtleBtn}`}
                title="Assemble all parts (0%)"
              >
                <Minimize2 className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Assemble All</span>
              </button>

              <div className="flex items-center gap-2 px-1">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(explodeFactor * 100)}
                  onChange={(e) => onExplodeChange(Number(e.target.value) / 100)}
                  aria-label="Exploded View Percentage"
                  className="h-1.5 w-28 sm:w-36 cursor-pointer appearance-none rounded-lg bg-slate-700 accent-sky-400"
                />
                <span
                  className={`w-10 text-right font-mono text-xs font-semibold ${
                    isDark ? 'text-sky-400' : 'text-sky-600'
                  }`}
                >
                  {Math.round(explodeFactor * 100)}%
                </span>
              </div>

              <button
                onClick={() => onExplodeChange(1)}
                className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${subtleBtn}`}
                title="Explode all parts (100%)"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Explode All</span>
              </button>
            </div>
          </>
        )}

        <div
          className={`hidden h-6 w-px sm:block ${
            isDark ? 'bg-slate-800' : 'bg-slate-200'
          }`}
        />

        {/* Camera Presets */}
        <div className="flex items-center gap-1">
          {(['isometric', 'top', 'front', 'side'] as CameraPreset[]).map(
            (preset) => (
              <button
                key={preset}
                onClick={() => onSelectCameraPreset(preset)}
                className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium capitalize transition-colors ${
                  cameraPreset === preset
                    ? 'border-sky-500/60 bg-sky-500/20 text-sky-400'
                    : subtleBtn
                }`}
              >
                {preset === 'isometric' ? 'Iso' : preset}
              </button>
            )
          )}
        </div>

        <div
          className={`hidden h-6 w-px sm:block ${
            isDark ? 'bg-slate-800' : 'bg-slate-200'
          }`}
        />

        {/* Utility Toggles: Spin Props, Auto-Rotate, Reset View */}
        <div className="flex items-center gap-1">
          <button
            onClick={onToggleSpinProps}
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              spinProps
                ? 'border-orange-500/60 bg-orange-500/20 text-orange-400'
                : subtleBtn
            }`}
            title="Toggle motor/propeller bench test spin"
          >
            <Fan className={`h-3.5 w-3.5 ${spinProps ? 'animate-spin' : ''}`} />
            <span className="hidden lg:inline">Spin</span>
          </button>

          <button
            onClick={onToggleAutoRotate}
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              autoRotate
                ? 'border-sky-500/60 bg-sky-500/20 text-sky-400'
                : subtleBtn
            }`}
            title="Toggle turntable auto-rotate"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Orbit</span>
          </button>

          <button
            onClick={onResetView}
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${subtleBtn}`}
            title="Reset camera and selection"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
