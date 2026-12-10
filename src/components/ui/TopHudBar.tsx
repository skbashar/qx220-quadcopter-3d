'use client';

import React from 'react';
import { Sun, Moon, Compass, MousePointerClick } from 'lucide-react';
import { PwaInstallButton } from './PwaInstallButton';

interface TopHudBarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  explodeFactor: number;
  buildMode: boolean;
  currentBuildStep: number;
}

export function TopHudBar({
  isDark,
  onToggleTheme,
  explodeFactor,
  buildMode,
  currentBuildStep,
}: TopHudBarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-4 top-4 z-20 flex items-center justify-between gap-4">
      {/* Brand / Model Title */}
      <div
        className={`pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-2.5 shadow-xl backdrop-blur-xl ${
          isDark
            ? 'border-slate-700/60 bg-slate-950/75 text-slate-100'
            : 'border-slate-300/80 bg-white/80 text-slate-900'
        }`}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
          <Compass className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-bold tracking-tight">
              QX-220 Mini Quadcopter
            </h1>
            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sky-400">
              3D CAD
            </span>
          </div>
          <p
            className={`text-[11px] ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Interactive Assembly &amp; Exploded-View Explorer
          </p>
        </div>
      </div>

      {/* Right Telemetry Pill + Install App + Theme Toggle */}
      <div className="pointer-events-auto flex items-center gap-2">
        <PwaInstallButton isDark={isDark} />
        <div
          className={`hidden items-center gap-2 rounded-xl border px-3 py-2 text-xs backdrop-blur-xl md:flex ${
            isDark
              ? 'border-slate-700/60 bg-slate-950/75 text-slate-300'
              : 'border-slate-300/80 bg-white/80 text-slate-700'
          }`}
        >
          <MousePointerClick className="h-3.5 w-3.5 text-sky-400" />
          <span>Click any part to inspect</span>
          <span className="mx-1 opacity-30">|</span>
          <span
            className={`font-mono text-[11px] font-semibold ${
              isDark ? 'text-sky-400' : 'text-sky-600'
            }`}
          >
            {buildMode
              ? `BUILD ${currentBuildStep}/11`
              : explodeFactor > 0.02
                ? `EXPLODED ${Math.round(explodeFactor * 100)}%`
                : 'ASSEMBLED'}
          </span>
        </div>

        <button
          onClick={onToggleTheme}
          className={`flex h-9 w-9 items-center justify-center rounded-xl border shadow-lg backdrop-blur-xl transition-colors ${
            isDark
              ? 'border-slate-700/60 bg-slate-950/75 text-amber-400 hover:bg-slate-800'
              : 'border-slate-300/80 bg-white/85 text-slate-700 hover:bg-slate-100'
          }`}
          title={isDark ? 'Switch to Light Studio Mode' : 'Switch to Dark HUD Mode'}
          aria-label="Toggle dark or light theme"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
