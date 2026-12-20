"use client";

import { useEffect, useRef, useState } from "react";

type ViewMode = "sculpture" | "elevation";

function drawStudioFallback(canvas: HTMLCanvasElement, stage: HTMLElement, viewMode: ViewMode) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = stage.clientWidth || 540;
  const h = stage.clientHeight || 500;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.5;
  const scale = Math.min(w, h) / 500;

  ctx.save();
  ctx.translate(cx + 18 * scale, cy + 168 * scale);
  ctx.fillStyle = "rgba(6, 5, 4, 0.72)";
  ctx.beginPath();
  ctx.ellipse(0, 0, 148 * scale, 32 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tilt = viewMode === "elevation" ? 0.04 : 0.32;
  const rings = [
    { rx: 185, ry: 72, rot: -0.24, color: "#9E3C1D", lw: 10 },
    { rx: 146, ry: 56, rot: 0.18, color: "#B84A27", lw: 12 },
    { rx: 112, ry: 44, rot: -0.14, color: "#B89365", lw: 4 },
  ];

  const strokeRings = (front: boolean) => {
    rings.forEach((r) => {
      ctx.save();
      ctx.translate(cx, cy - 8 * scale);
      ctx.rotate(r.rot * (viewMode === "elevation" ? 0.35 : 1));
      ctx.strokeStyle = front && r.color === "#9E3C1D" ? "#D97753" : r.color;
      ctx.lineWidth = r.lw * scale;
      ctx.beginPath();
      ctx.ellipse(0, 0, r.rx * scale, r.ry * (viewMode === "elevation" ? 0.42 : 1) * scale, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
  };

  strokeRings(false);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = "#DCD3C7";
  ctx.beginPath();
  ctx.moveTo(-125 * scale, 78 * scale);
  ctx.lineTo(-22 * scale, 118 * scale);
  ctx.lineTo(-22 * scale, -112 * scale);
  ctx.lineTo(-125 * scale, -72 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ECE5DB";
  ctx.beginPath();
  ctx.moveTo(28 * scale, 96 * scale);
  ctx.lineTo(132 * scale, 52 * scale);
  ctx.lineTo(132 * scale, -108 * scale);
  ctx.lineTo(28 * scale, -142 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.12 + tilt * 0.25);
  const monoGrad = ctx.createLinearGradient(-46 * scale, -160 * scale, 46 * scale, 150 * scale);
  monoGrad.addColorStop(0, "#3A332D");
  monoGrad.addColorStop(0.5, "#231F1C");
  monoGrad.addColorStop(1, "#161412");
  ctx.fillStyle = monoGrad;
  ctx.beginPath();
  ctx.moveTo(-42 * scale, -158 * scale);
  ctx.lineTo(8 * scale, -176 * scale);
  ctx.lineTo(8 * scale, 152 * scale);
  ctx.lineTo(-42 * scale, 134 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#2E2823";
  ctx.beginPath();
  ctx.moveTo(8 * scale, -176 * scale);
  ctx.lineTo(54 * scale, -148 * scale);
  ctx.lineTo(54 * scale, 130 * scale);
  ctx.lineTo(8 * scale, 152 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#C9A172";
  ctx.fillRect(4 * scale, -164 * scale, 6 * scale, 304 * scale);
  ctx.restore();

  strokeRings(true);
}

export function HeroScene3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<ViewMode>("sculpture");
  const [viewMode, setViewMode] = useState<ViewMode>("sculpture");

  useEffect(() => {
    viewRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    const startFallback = () => {
      const paint = () => drawStudioFallback(canvas, stage, viewRef.current);
      paint();
      const onResize = () => paint();
      window.addEventListener("resize", onResize);
      cleanup = () => window.removeEventListener("resize", onResize);
    };

    (async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
        } catch {
          startFallback();
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.94;
        renderer.setClearColor(0x141210, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 1.35, 9.6);
        camera.lookAt(0, 0.1, 0);

        scene.add(new THREE.HemisphereLight(0xefe8de, 0x1a1512, 0.42));
        const keyLight = new THREE.DirectionalLight(0xffebd6, 1.48);
        keyLight.position.set(5.8, 7.6, 5.8);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 26;
        keyLight.shadow.camera.left = -5;
        keyLight.shadow.camera.right = 5;
        keyLight.shadow.camera.top = 5;
        keyLight.shadow.camera.bottom = -5;
        keyLight.shadow.bias = -0.0005;
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xc85a34, 0.95);
        rimLight.position.set(-6.5, 3.2, -4.5);
        scene.add(rimLight);
        const fillLight = new THREE.DirectionalLight(0xdfd5c8, 0.36);
        fillLight.position.set(-4.2, -1.8, 5);
        scene.add(fillLight);

        const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.45 }));
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.y = -2.35;
        shadowPlane.receiveShadow = true;
        scene.add(shadowPlane);

        const sculpture = new THREE.Group();
        sculpture.position.y = 0.08;
        scene.add(sculpture);

        const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x1a1715, roughness: 0.34, metalness: 0.38 });
        const terracottaMat = new THREE.MeshStandardMaterial({ color: 0x9e3818, roughness: 0.44, metalness: 0.06 });
        const ochreRingMat = new THREE.MeshStandardMaterial({ color: 0xbe4f2b, roughness: 0.46, metalness: 0.08 });
        const limestoneMat = new THREE.MeshStandardMaterial({ color: 0xe2d9cc, roughness: 0.72, metalness: 0.02 });
        const warmStoneMat = new THREE.MeshStandardMaterial({ color: 0xc9beb0, roughness: 0.76, metalness: 0.02 });
        const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xc69a64, roughness: 0.24, metalness: 0.86 });

        const monolithGroup = new THREE.Group();
        monolithGroup.rotation.z = -0.11;
        monolithGroup.rotation.y = 0.28;
        sculpture.add(monolithGroup);

        const coreSlab = new THREE.Mesh(new THREE.BoxGeometry(0.92, 3.85, 0.56), obsidianMat);
        coreSlab.castShadow = true;
        coreSlab.receiveShadow = true;
        monolithGroup.add(coreSlab);

        const upperCrown = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.68, 0.62), terracottaMat);
        upperCrown.position.set(0.24, 1.48, 0.04);
        upperCrown.castShadow = true;
        upperCrown.receiveShadow = true;
        monolithGroup.add(upperCrown);

        const bronzeSpine = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.92, 0.62), bronzeMat);
        bronzeSpine.position.set(0.18, 0, 0.02);
        bronzeSpine.castShadow = true;
        monolithGroup.add(bronzeSpine);

        const leftPlane = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.55, 0.16), limestoneMat);
        leftPlane.position.set(-1.12, -0.22, -0.34);
        leftPlane.rotation.y = 0.36;
        leftPlane.castShadow = true;
        leftPlane.receiveShadow = true;
        sculpture.add(leftPlane);

        const rightPlane = new THREE.Mesh(new THREE.BoxGeometry(1.32, 2.15, 0.14), warmStoneMat);
        rightPlane.position.set(1.18, 0.32, -0.28);
        rightPlane.rotation.y = -0.42;
        rightPlane.castShadow = true;
        rightPlane.receiveShadow = true;
        sculpture.add(rightPlane);

        const horizontalDatum = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.11, 0.92), limestoneMat);
        horizontalDatum.position.set(-0.08, -1.24, 0.16);
        horizontalDatum.rotation.y = 0.22;
        horizontalDatum.castShadow = true;
        horizontalDatum.receiveShadow = true;
        sculpture.add(horizontalDatum);

        const outerTerracottaRing = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.115, 28, 120), terracottaMat);
        outerTerracottaRing.rotation.set(Math.PI * 0.41, 0.26, -0.18);
        outerTerracottaRing.castShadow = true;
        outerTerracottaRing.receiveShadow = true;
        sculpture.add(outerTerracottaRing);

        const midOchreRing = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.085, 24, 110), ochreRingMat);
        midOchreRing.rotation.set(Math.PI * 0.56, -0.32, 0.24);
        midOchreRing.castShadow = true;
        midOchreRing.receiveShadow = true;
        sculpture.add(midOchreRing);

        const bronzeOrbitBand = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.032, 20, 120), bronzeMat);
        bronzeOrbitBand.rotation.set(Math.PI * 0.34, -0.18, 0.12);
        bronzeOrbitBand.castShadow = true;
        sculpture.add(bronzeOrbitBand);

        const innerBronzeCollar = new THREE.Mesh(new THREE.TorusGeometry(1.24, 0.036, 18, 96), bronzeMat);
        innerBronzeCollar.rotation.set(Math.PI * 0.48, 0.08, -0.06);
        innerBronzeCollar.position.y = -0.32;
        innerBronzeCollar.castShadow = true;
        sculpture.add(innerBronzeCollar);

        const nodeA = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 24), terracottaMat);
        nodeA.position.set(1.78, 0.88, 0.64);
        nodeA.castShadow = true;
        sculpture.add(nodeA);

        const nodeB = new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 20), limestoneMat);
        nodeB.position.set(-1.68, -0.62, 0.78);
        nodeB.castShadow = true;
        sculpture.add(nodeB);

        let targetRotY = -0.38;
        let targetRotX = 0.16;
        let currentRotY = targetRotY;
        let currentRotX = targetRotX;
        let targetCamY = 1.35;
        let currentCamY = targetCamY;
        let pointerTiltX = 0;
        let pointerTiltY = 0;
        let isDragging = false;
        let lastX = 0;
        let lastY = 0;
        let frame = 0;
        let t = 0;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const applyPreset = () => {
          if (viewRef.current === "elevation") {
            targetRotY = 0.04;
            targetRotX = 0.02;
            targetCamY = 0.15;
          } else {
            targetRotY = -0.38;
            targetRotX = 0.16;
            targetCamY = 1.35;
          }
        };

        const onPointerDown = (e: PointerEvent) => {
          isDragging = true;
          lastX = e.clientX;
          lastY = e.clientY;
          stage.setPointerCapture(e.pointerId);
        };
        const onPointerMove = (e: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          if (isDragging) {
            targetRotY += (e.clientX - lastX) * 0.008;
            targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + (e.clientY - lastY) * 0.006));
            lastX = e.clientX;
            lastY = e.clientY;
          } else if (!reduced) {
            pointerTiltX = (((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.08;
            pointerTiltY = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.12;
          }
        };
        const endDrag = () => { isDragging = false; };
        const onLeave = () => { isDragging = false; pointerTiltX = 0; pointerTiltY = 0; };

        stage.addEventListener("pointerdown", onPointerDown);
        stage.addEventListener("pointermove", onPointerMove);
        stage.addEventListener("pointerup", endDrag);
        stage.addEventListener("pointercancel", endDrag);
        stage.addEventListener("pointerleave", onLeave);

        const resize = () => {
          const w = stage.clientWidth || 540;
          const h = stage.clientHeight || 500;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        };
        resize();
        window.addEventListener("resize", resize);

        const renderFrame = () => {
          applyPreset();
          if (!reduced) {
            t += 0.004;
            if (!isDragging && viewRef.current === "sculpture") targetRotY += 0.0014;
            outerTerracottaRing.rotation.z = -0.18 + Math.sin(t) * 0.04;
            midOchreRing.rotation.z = 0.24 - Math.cos(t * 0.85) * 0.04;
          }
          currentRotY += (targetRotY + pointerTiltY - currentRotY) * 0.08;
          currentRotX += (targetRotX + pointerTiltX - currentRotX) * 0.08;
          currentCamY += (targetCamY - currentCamY) * 0.08;
          sculpture.rotation.y = currentRotY;
          sculpture.rotation.x = currentRotX;
          camera.position.y = currentCamY;
          camera.lookAt(0, 0.08, 0);
          renderer.render(scene, camera);
          frame = requestAnimationFrame(renderFrame);
        };

        sculpture.rotation.y = currentRotY;
        sculpture.rotation.x = currentRotX;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(renderFrame);

        cleanup = () => {
          cancelAnimationFrame(frame);
          window.removeEventListener("resize", resize);
          stage.removeEventListener("pointerdown", onPointerDown);
          stage.removeEventListener("pointermove", onPointerMove);
          stage.removeEventListener("pointerup", endDrag);
          stage.removeEventListener("pointercancel", endDrag);
          stage.removeEventListener("pointerleave", onLeave);
          renderer.dispose();
        };
      } catch {
        if (!disposed) startFallback();
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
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
