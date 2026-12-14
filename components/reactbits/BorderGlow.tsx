"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";

interface BorderGlowProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  borderRadius?: string;
}

/**
 * React Bits — BorderGlow
 * Pointer-proximal champagne border illumination for flagship frames and dossiers.
 */
export function BorderGlow({
  children,
  className = "",
  glowColor = "rgba(199, 169, 116, 0.55)",
  borderRadius = "16px",
}: BorderGlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCoords((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative p-[1px] transition-colors ${className}`}
      style={{
        borderRadius,
        background: coords.active
          ? `radial-gradient(380px circle at ${coords.x}% ${coords.y}%, ${glowColor}, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.04) 100%)`
          : "linear-gradient(135deg, rgba(199,169,116,0.18), rgba(255,255,255,0.05) 50%, rgba(199,169,116,0.12))",
      }}
    >
      <div
        className="relative h-full w-full overflow-hidden bg-[#0c0c0e]"
        style={{ borderRadius: `calc(${borderRadius} - 1px)` }}
      >
        {children}
      </div>
    </div>
  );
}
