"use client";

import { useEffect, useRef } from "react";

/** Lightweight projected wireframe sculpture. Canvas is decorative; the CSS poster remains underneath. */
export function HeroScene3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;
    const ctx = context;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const points = Array.from({ length: 42 }, (_, i) => {
      const phi = Math.acos(1 - 2 * (i + 0.5) / 42);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return [Math.cos(theta) * Math.sin(phi), Math.cos(phi), Math.sin(theta) * Math.sin(phi)] as const;
    });
    let width = 0, height = 0, frame = 0, visible = true, pointerX = 0, pointerY = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width; height = rect.height;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };
    const draw = (time: number) => {
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.76, cy = height * 0.5, radius = Math.min(width, height) * 0.39;
      const scroll = Math.min(1, Math.max(0, -canvas.getBoundingClientRect().top / Math.max(height, 1)));
      const spin = (reduced.matches ? 0.35 : time * 0.00016) + scroll * 0.9;
      const sy = Math.sin(spin + pointerX * 0.38), cyaw = Math.cos(spin + pointerX * 0.38);
      const sx = Math.sin(pointerY * 0.3), cxp = Math.cos(pointerY * 0.3);
      ctx.globalAlpha = 1 - scroll * 0.72;
      const projected = points.map(([x, y, z]) => {
        const rx = x * cyaw - z * sy, rz = x * sy + z * cyaw;
        const ry = y * cxp - rz * sx, depth = y * sx + rz * cxp;
        const perspective = 1 / (1.8 - depth * 0.36);
        return { x: cx + rx * radius * perspective, y: cy + ry * radius * perspective, z: depth };
      });
      ctx.lineWidth = 1.05;
      for (let i = 0; i < projected.length; i++) for (let j = i + 1; j < projected.length; j++) {
        const a = projected[i], b = projected[j];
        if ((a.x - b.x) ** 2 + (a.y - b.y) ** 2 > radius * radius * 0.37) continue;
        const depth = Math.max(0, (a.z + b.z) / 2);
        const stroke = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        stroke.addColorStop(0, `rgba(214,239,74,${0.08 + depth * 0.24})`);
        stroke.addColorStop(0.48, `rgba(255,255,255,${0.12 + depth * 0.32})`);
        stroke.addColorStop(1, `rgba(131,211,171,${0.07 + depth * 0.2})`);
        ctx.strokeStyle = stroke;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      for (const p of projected) {
        ctx.fillStyle = `rgba(244,246,242,${0.25 + Math.max(0, p.z) * 0.5})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.z > 0.4 ? 1.6 : 0.8, 0, Math.PI * 2); ctx.fill();
      }
      // Luminous orbital glass rings add scale and a restrained lens flare.
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.38 + spin * 0.14); ctx.scale(1, 0.34);
      const halo = ctx.createRadialGradient(0, 0, radius * 0.4, 0, 0, radius * 1.3);
      halo.addColorStop(0, "rgba(214,239,74,0)"); halo.addColorStop(0.72, "rgba(214,239,74,.20)"); halo.addColorStop(1, "rgba(244,246,242,0)");
      ctx.strokeStyle = halo; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(0, 0, radius * 1.02, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "rgba(244,246,242,.28)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, radius * 1.02, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ctx.globalAlpha = 1;
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    };
    const onMove = (event: PointerEvent) => { pointerX = event.clientX / innerWidth - 0.5; pointerY = event.clientY / innerHeight - 0.5; };
    const onVisibility = () => { if (!document.hidden && visible) frame = requestAnimationFrame(draw); else cancelAnimationFrame(frame); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; onVisibility(); });
    observer.observe(canvas);
    const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    if (!reduced.matches) frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); resizeObserver.disconnect(); window.removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVisibility); canvas.width = 0; canvas.height = 0; };
  }, []);
  return <canvas ref={canvasRef} aria-hidden="true" className="hero-scene" />;
}
