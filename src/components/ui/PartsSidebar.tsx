'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import {
  CATEGORY_COLORS,
  DRONE_PARTS,
  DronePartId,
  SUBSYSTEM_ORDER,
  SubsystemCategory,
} from '@/data/droneParts';

interface PartsSidebarProps {
  selectedPart: DronePartId | null;
  hoveredPart: DronePartId | null;
  onSelectPart: (id: DronePartId) => void;
  onHoverPart: (id: DronePartId | null) => void;
  buildMode: boolean;
  currentBuildStep: number;
  isDark: boolean;
}

export function PartsSidebar({
  selectedPart,
  hoveredPart,
  onSelectPart,
  onHoverPart,
  buildMode,
  currentBuildStep,
  isDark,
}: PartsSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeFilter, setActiveFilter] = useState<SubsystemCategory | 'All'>('All');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setCollapsed(true);
    }
  }, []);

  const panelClass = isDark
    ? 'border-slate-700/60 bg-slate-950/75 text-slate-100'
    : 'border-slate-300/80 bg-white/80 text-slate-900';

  const visibleCategories =
    activeFilter === 'All' ? SUBSYSTEM_ORDER : [activeFilter];

  return (
    <div className="pointer-events-none fixed left-4 top-20 bottom-28 z-20 flex items-start">
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={`pointer-events-auto flex max-h-full w-72 flex-col overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl ${panelClass}`}
          >
            {/* Header */}
            <div
              className={`flex items-center justify-between border-b px-4 py-3 ${
                isDark ? 'border-slate-800' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-sky-400" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Parts Manifest
                </span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isDark
                      ? 'bg-slate-800 text-slate-400'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {DRONE_PARTS.length}
                </span>
              </div>
              <button
                onClick={() => setCollapsed(true)}
                className={`rounded-lg p-1 transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                    : 'text-slate-500 hover:bg-slate-200 hover:text-slate-900'
                }`}
                title="Collapse sidebar"
                aria-label="Collapse parts sidebar"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>

            {/* Subsystem Filter Pills */}
            <div
              className={`flex flex-wrap gap-1 border-b px-3 py-2.5 ${
                isDark ? 'border-slate-800/80' : 'border-slate-200/80'
              }`}
            >
              {(['All', ...SUBSYSTEM_ORDER] as const).map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-all ${
                      active
                        ? 'bg-sky-500 text-white shadow-sm'
                        : isDark
                          ? 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Grouped Parts List */}
            <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
              {visibleCategories.map((category) => {
                const parts = DRONE_PARTS.filter((p) => p.category === category);
                return (
                  <div key={category}>
                    <div className="mb-1.5 flex items-center gap-1.5 px-1">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: CATEGORY_COLORS[category] }}
                      />
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-widest ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {category}
                      </span>
                    </div>

                    <div className="space-y-1">
                      {parts.map((part) => {
                        const isSelected = selectedPart === part.id;
                        const isHovered = hoveredPart === part.id;
                        const installedInBuild =
                          !buildMode || part.buildStep <= currentBuildStep;

                        return (
                          <button
                            key={part.id}
                            onClick={() => onSelectPart(part.id)}
                            onMouseEnter={() => onHoverPart(part.id)}
                            onMouseLeave={() => onHoverPart(null)}
                            className={`group flex w-full items-center justify-between rounded-xl border px-2.5 py-2 text-left text-xs transition-all ${
                              isSelected
                                ? isDark
                                  ? 'border-sky-400/60 bg-sky-500/15 text-sky-200'
                                  : 'border-sky-500/60 bg-sky-50 text-sky-900'
                                : isHovered
                                  ? isDark
                                    ? 'border-slate-700 bg-slate-800/80 text-slate-100'
                                    : 'border-slate-300 bg-slate-100 text-slate-900'
                                  : isDark
                                    ? 'border-transparent bg-slate-900/40 text-slate-300 hover:bg-slate-800/60'
                                    : 'border-transparent bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                            } ${!installedInBuild ? 'opacity-45' : ''}`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              {buildMode ? (
                                installedInBuild ? (
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                ) : (
                                  <Circle className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                                )
                              ) : (
                                <span
                                  className="h-2 w-2 shrink-0 rounded-full"
                                  style={{ backgroundColor: part.accentColor }}
                                />
                              )}
                              <span className="truncate font-medium">
                                {part.shortName}
                              </span>
                            </div>
                            <span
                              className={`ml-2 shrink-0 font-mono text-[10px] ${
                                isDark ? 'text-slate-500' : 'text-slate-400'
                              }`}
                            >
                              #{String(part.buildStep).padStart(2, '0')}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {collapsed && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => setCollapsed(false)}
          className={`pointer-events-auto flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium shadow-xl backdrop-blur-xl transition-colors ${panelClass}`}
          title="Expand parts list"
        >
          <Layers className="h-4 w-4 text-sky-400" />
          <span>Parts</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </motion.button>
      )}
    </div>
  );
}
