"use client";

import type { ReactNode } from "react";

interface ShinyTextProps {
  text?: string;
  children?: ReactNode;
  disabled?: boolean;
  speed?: number;
  className?: string;
  tone?: "silver" | "gold";
}

/**
 * React Bits — ShinyText
 * Metallic sweeping shimmer highlight across typography.
 */
export function ShinyText({
  text,
  children,
  disabled = false,
  speed = 4.5,
  className = "",
  tone = "silver",
}: ShinyTextProps) {
  const gradient =
    tone === "gold"
      ? "linear-gradient(120deg, rgba(199,169,116,0.55) 38%, rgba(255,244,218,1) 50%, rgba(199,169,116,0.55) 62%)"
      : "linear-gradient(120deg, rgba(245,244,240,0.45) 38%, rgba(255,255,255,0.98) 50%, rgba(245,244,240,0.45) 62%)";

  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${
        disabled ? "" : "animate-rb-shine"
      } ${className}`}
      style={{
        backgroundImage: gradient,
        backgroundSize: "200% 100%",
        WebkitBackgroundClip: "text",
        animationDuration: `${speed}s`,
      }}
    >
      {children ?? text}
    </span>
  );
}
