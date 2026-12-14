"use client";

import { useEffect, useState } from "react";

interface LightRaysProps {
  raysColor?: string;
  opacity?: number;
  followMouse?: boolean;
  className?: string;
}

/**
 * React Bits — LightRays
 * Subtle volumetric shafts of light sweeping cleanly from top-center over video/dark backdrops.
 */
export function LightRays({
  raysColor = "rgba(199, 169, 116, 0.14)",
  opacity = 0.85,
  followMouse = true,
  className = "",
}: LightRaysProps) {
  const [tilt, setTilt] = useState(0);

  useEffect(() => {
    if (!followMouse) return;
    const onMove = (e: MouseEvent) => {
      const ratio = e.clientX / window.innerWidth - 0.5;
      setTilt(ratio * 10);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [followMouse]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity }}
    >
      <div
        className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[140%] h-[95%] transition-transform duration-700 ease-out"
        style={{
          transform: `rotate(${tilt}deg)`,
          background: `
            radial-gradient(ellipse 45% 55% at 50% 0%, ${raysColor}, transparent 75%),
            conic-gradient(from 155deg at 50% -10%, transparent 0deg, ${raysColor} 14deg, transparent 28deg, ${raysColor} 42deg, transparent 58deg)
          `,
          filter: "blur(28px)",
        }}
      />
    </div>
  );
}
