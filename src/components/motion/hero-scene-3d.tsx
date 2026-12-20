"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { mountResonanceMonolith, type ViewMode } from "./resonance-monolith";

export function HeroScene3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<ViewMode>("sculpture");
  const [viewMode, setViewMode] = useState<ViewMode>("sculpture");

  useEffect(() => {
    viewRef.current = viewMode;
  }, [viewMode]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    return mountResonanceMonolith(canvas, stage, () => viewRef.current);
  }, []);

  return (
    <div className="flex flex-col">
      <div
        ref={stageRef}
        className="monolith-stage"
        role="img"
        aria-label="The Resonance Monolith, an interactive 3D studio sculpture of sculpted terracotta acoustic rings, architectural limestone planes, and brushed bronze bands orbiting a central angled obsidian monolith"
      >
        <canvas ref={canvasRef} />
      </div>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-3.5 text-[13px] text-ink-on-dark-muted">
        <div className="flex items-center gap-5" role="group" aria-label="Sculpture camera angle">
          <button
            type="button"
            className={`border-b-[1.5px] pb-1 text-[13px] font-semibold ${viewMode === "sculpture" ? "border-ochre text-ink-on-dark" : "border-transparent"}`}
            onClick={() => setViewMode("sculpture")}
          >
            Sculpture View
          </button>
          <button
            type="button"
            className={`border-b-[1.5px] pb-1 text-[13px] font-semibold ${viewMode === "elevation" ? "border-ochre text-ink-on-dark" : "border-transparent"}`}
            onClick={() => setViewMode("elevation")}
          >
            Elevation View
          </button>
        </div>
        <span>Drag to rotate</span>
      </div>
    </div>
  );
}
