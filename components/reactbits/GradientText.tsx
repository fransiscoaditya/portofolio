"use client";

import type { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
  showBorder?: boolean;
}

/**
 * React Bits — GradientText
 * Smooth animated champagne-gold & ivory gradient fill.
 */
export function GradientText({
  children,
  className = "",
  colors = ["#f5f4f0", "#c7a974", "#ebd4a7", "#c7a974", "#f5f4f0"],
  animationSpeed = 7,
  showBorder = false,
}: GradientTextProps) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(to right, ${colors.join(", ")})`,
    backgroundSize: "300% 100%",
    animationDuration: `${animationSpeed}s`,
  };

  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden ${
        showBorder ? "px-3 py-1 rounded-full" : ""
      } ${className}`}
    >
      {showBorder && (
        <span
          aria-hidden="true"
          className="absolute inset-0 z-0 animate-rb-gradient pointer-events-none rounded-full"
          style={gradientStyle}
        >
          <span className="absolute inset-[1px] bg-[#0a0a0a] rounded-full" />
        </span>
      )}
      <span
        className="relative z-10 inline-block text-transparent bg-clip-text animate-rb-gradient"
        style={{
          ...gradientStyle,
          WebkitBackgroundClip: "text",
        }}
      >
        {children}
      </span>
    </span>
  );
}
