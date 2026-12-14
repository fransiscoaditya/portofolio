"use client";

import { useEffect, useRef } from "react";

interface ParticlesProps {
  particleCount?: number;
  particleColors?: string[];
  speed?: number;
  moveParticlesOnHover?: boolean;
  particleHoverFactor?: number;
  alphaParticles?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
  depth: number;
}

/**
 * React Bits — Particles
 * Drifting 3D-depth atmospheric dust reacting smoothly to pointer parallax.
 */
export function Particles({
  particleCount = 55,
  particleColors = ["#f5f4f0", "#c7a974", "#e6d2ad"],
  speed = 0.22,
  moveParticlesOnHover = true,
  particleHoverFactor = 18,
  alphaParticles = true,
  className = "",
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    for (let i = 0; i < particleCount; i++) {
      const depth = 0.35 + Math.random() * 0.65;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speed,
        vy: (-0.15 - Math.random() * 0.4) * speed,
        radius: (0.7 + Math.random() * 1.4) * depth,
        alpha: alphaParticles ? 0.2 + Math.random() * 0.55 : 0.65,
        color: particleColors[i % particleColors.length],
        depth,
      });
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!moveParticlesOnHover) return;
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let rafId: number;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const drawX = p.x + mouse.x * particleHoverFactor * p.depth;
        const drawY = p.y + mouse.y * particleHoverFactor * p.depth;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [particleCount, particleColors, speed, moveParticlesOnHover, particleHoverFactor, alphaParticles]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
}
