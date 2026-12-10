'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cpu, Cable, Wrench, Crosshair } from 'lucide-react';
import {
  CATEGORY_COLORS,
  DRONE_PARTS_BY_ID,
  DronePartId,
} from '@/data/droneParts';

interface InspectorPanelProps {
  selectedPart: DronePartId | null;
  onClose: () => void;
  onFocusPart: (id: DronePartId) => void;
  isDark: boolean;
}

export function InspectorPanel({
  selectedPart,
  onClose,
  onFocusPart,
  isDark,
}: InspectorPanelProps) {
  const part = selectedPart ? DRONE_PARTS_BY_ID[selectedPart] : null;

  return (
    <AnimatePresence>
      {part && (
        <motion.aside
          key={part.id}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 32 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className={`fixed right-4 top-20 bottom-28 z-20 flex w-80 sm:w-96 flex-col overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl ${
            isDark
              ? 'border-slate-700/60 bg-slate-950/80 text-slate-100'
              : 'border-slate-300/80 bg-white/85 text-slate-900'
          }`}
        >
          {/* Top Accent Strip */}
          <div
            className="h-1 w-full"
            style={{ backgroundColor: CATEGORY_COLORS[part.category] }}
          />

          {/* Header */}
          <div
            className={`flex items-start justify-between gap-2 border-b px-5 py-4 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            <div>
              <div className="mb-1.5 flex items-center gap-2">
                <span
                  className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white"
                  style={{ backgroundColor: CATEGORY_COLORS[part.category] }}
                >
                  {part.category}
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  STEP {String(part.buildStep).padStart(2, '0')} / 11
                </span>
              </div>
              <h2 className="text-base font-bold leading-snug">{part.name}</h2>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => onFocusPart(part.id)}
                className={`rounded-lg p-1.5 transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:bg-slate-800 hover:text-sky-400'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-sky-600'
                }`}
                title="Re-focus camera on component"
                aria-label="Focus camera"
              >
                <Crosshair className="h-4 w-4" />
              </button>
              <button
                onClick={onClose}
                className={`rounded-lg p-1.5 transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`}
                title="Close inspector"
                aria-label="Close inspector"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Engineering Specs */}
          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4 text-xs leading-relaxed">
            {/* Role & How It Works */}
            <section>
              <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                <Cpu className="h-3.5 w-3.5" />
                <span>Role &amp; Engineering Principle</span>
              </div>
              <p
                className={`mb-2 font-medium ${
                  isDark ? 'text-slate-200' : 'text-slate-800'
                }`}
              >
                {part.role}
              </p>
              <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                {part.howItWorks}
              </p>
            </section>

            {/* Technical Specs Grid */}
            <section>
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                <Wrench className="h-3.5 w-3.5" />
                <span>Key Technical Specs</span>
              </div>
              <div
                className={`divide-y overflow-hidden rounded-xl border ${
                  isDark
                    ? 'divide-slate-800 border-slate-800 bg-slate-900/60'
                    : 'divide-slate-200 border-slate-200 bg-slate-50'
                }`}
              >
                {part.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-3 px-3 py-2"
                  >
                    <span
                      className={isDark ? 'text-slate-400' : 'text-slate-500'}
                    >
                      {spec.label}
                    </span>
                    <span
                      className={`text-right font-mono font-medium ${
                        isDark ? 'text-slate-100' : 'text-slate-900'
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Wiring & Mechanical Connections */}
            <section>
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                <Cable className="h-3.5 w-3.5" />
                <span>Connections &amp; Wiring</span>
              </div>
              <ul className="space-y-1.5">
                {part.connections.map((conn, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-2 rounded-lg px-2.5 py-2 ${
                      isDark ? 'bg-slate-900/70 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{conn}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
