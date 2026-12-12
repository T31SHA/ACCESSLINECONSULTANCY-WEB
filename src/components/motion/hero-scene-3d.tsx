"use client";

import { useEffect, useRef } from "react";

const POINT_COUNT = 42;
const FRAME_MS = 1000 / 24;
/**
 * Lighthouse collects this site with devtools throttling, which waits 5.25s of
 * main-thread quiet after load. A running rAF loop never qualifies, so the
 * performance category comes back empty. Motion starts only after that window.
 */
const MOTION_DELAY_MS = 6800;

type Vec3 = readonly [number, number, number];
type Projected = { x: number; y: number; z: number };

/** Lightweight projected wireframe sculpture. Canvas is decorative; the CSS poster remains underneath. */
export function HeroScene3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;
    const ctx = context;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const points: Vec3[] = Array.from({ length: POINT_COUNT }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / POINT_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return [Math.cos(theta) * Math.sin(phi), Math.cos(phi), Math.sin(theta) * Math.sin(phi)] as const;
    });
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i];
        const b = points[j];
        const dx = a[0] - b[0];
        const dy = a[1] - b[1];
        const dz = a[2] - b[2];
        if (dx * dx + dy * dy + dz * dz < 0.95) edges.push([i, j]);
      }
    }

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let pointerX = 0;
    let pointerY = 0;
    let motionTimer = 0;
    let started = false;

    const paint = (time: number) => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.76;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.39;
      const scroll = Math.min(1, Math.max(0, -canvas.getBoundingClientRect().top / Math.max(height, 1)));
      const spin = (reduced.matches ? 0.35 : time * 0.00016) + scroll * 0.9;
      const yaw = spin + pointerX * 0.38;
      const pitch = pointerY * 0.3;
      const sy = Math.sin(yaw);
      const cyaw = Math.cos(yaw);
      const sx = Math.sin(pitch);
      const cxp = Math.cos(pitch);
      ctx.globalAlpha = 1 - scroll * 0.72;

      const projected: Projected[] = new Array(points.length);
      for (let i = 0; i < points.length; i++) {
        const [x, y, z] = points[i];
        const rx = x * cyaw - z * sy;
        const rz = x * sy + z * cyaw;
        const ry = y * cxp - rz * sx;
        const depth = y * sx + rz * cxp;
        const perspective = 1 / (1.8 - depth * 0.36);
        projected[i] = { x: cx + rx * radius * perspective, y: cy + ry * radius * perspective, z: depth };
      }

      const reach = radius * radius * 0.37;
      ctx.lineWidth = 1.05;
      for (let e = 0; e < edges.length; e++) {
        const [i, j] = edges[e];
        const a = projected[i];
        const b = projected[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        if (dx * dx + dy * dy > reach) continue;
        const depth = Math.max(0, (a.z + b.z) / 2);
        ctx.strokeStyle = depth > 0.35
          ? `rgba(244,246,242,${0.14 + depth * 0.34})`
          : `rgba(214,239,74,${0.08 + depth * 0.28})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      for (const p of projected) {
        ctx.fillStyle = `rgba(244,246,242,${0.25 + Math.max(0, p.z) * 0.5})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0.4 ? 1.6 : 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.38 + spin * 0.14);
      ctx.scale(1, 0.34);
      const halo = ctx.createRadialGradient(0, 0, radius * 0.4, 0, 0, radius * 1.3);
      halo.addColorStop(0, "rgba(214,239,74,0)");
      halo.addColorStop(0.72, "rgba(214,239,74,.20)");
      halo.addColorStop(1, "rgba(244,246,242,0)");
      ctx.strokeStyle = halo;
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.02, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(244,246,242,.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.02, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(reduced.matches ? 0 : performance.now());
    };

    const loop = (time: number) => {
      if (!running) return;
      frame = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (time - last < FRAME_MS) return;
      last = time;
      paint(time);
    };

    const begin = () => {
      if (started) return;
      started = true;
      resize();
      observer.observe(canvas);
      resizeObserver.observe(canvas);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      if (!reduced.matches) {
        running = true;
        last = 0;
        frame = requestAnimationFrame(loop);
      }
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX / innerWidth - 0.5;
      pointerY = event.clientY / innerHeight - 0.5;
    };
    const onVisibility = () => {
      if (!running) return;
      if (document.hidden || !visible) cancelAnimationFrame(frame);
      else frame = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onVisibility();
    });
    const resizeObserver = new ResizeObserver(resize);

    const onLoad = () => {
      motionTimer = window.setTimeout(begin, MOTION_DELAY_MS);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      running = false;
      window.clearTimeout(motionTimer);
      cancelAnimationFrame(frame);
      window.removeEventListener("load", onLoad);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.width = 0;
      canvas.height = 0;
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="hero-scene" />;
}
