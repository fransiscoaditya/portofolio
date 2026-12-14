"use client";

import type { ReactNode } from "react";

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  borderRadius?: string;
  active?: boolean;
}

/**
 * React Bits — GlassSurface
 * Frosted architectural obsidian glass pill / panel with specular top highlight.
 */
export function GlassSurface({
  children,
  className = "",
  borderRadius = "9999px",
  active = false,
}: GlassSurfaceProps) {
  return (
    <div
      style={{ borderRadius }}
      className={`relative backdrop-blur-xl bg-[#0e0e10]/75 border transition-colors duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_40px_rgba(0,0,0,0.45)] ${
        active ? "border-[#c7a974]/40" : "border-white/[0.08]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
