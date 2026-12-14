"use client";

import { useEffect, useRef } from "react";

interface AuroraProps {
  colorStops?: [string, string, string];
  amplitude?: number;
  blend?: number;
  speed?: number;
  className?: string;
}

/**
 * React Bits — Aurora
 * Smooth organic light curtain calibrated to obsidian charcoal & Javanese champagne gold.
 */
export function Aurora({
  colorStops = ["#241c10", "#c7a974", "#3d2f18"],
  amplitude = 1.0,
  blend = 0.55,
  speed = 0.6,
  className = "",
}: AuroraProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * 0.5));
      canvas.height = Math.max(1, Math.floor(height * 0.5));
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;
    let rafId: number;

    const draw = () => {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      const t = time * speed * 0.008;
      ctx.globalCompositeOperation = "lighter";

      colorStops.forEach((color, idx) => {
        const phase = idx * 2.1;
        const cx = cw * (0.25 + idx * 0.26) + Math.sin(t + phase) * cw * 0.14 * amplitude;
        const cy = ch * (0.35 + Math.cos(t * 0.8 + phase) * 0.18 * amplitude);
        const radius = Math.max(cw, ch) * (0.45 + blend * 0.25);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `${color}44`);
        grad.addColorStop(0.55, `${color}16`);
        grad.addColorStop(1, "transparent");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);
      });

      ctx.globalCompositeOperation = "source-over";

      if (!prefersReduced) {
        time += 1;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [colorStops, amplitude, blend, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none w-full h-full blur-2xl ${className}`}
    />
  );
}
