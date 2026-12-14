"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

interface GlareHoverProps {
  children?: ReactNode;
  width?: string;
  height?: string;
  background?: string;
  borderRadius?: string;
  borderColor?: string;
  glareColor?: string;
  glareOpacity?: number;
  glareAngle?: number;
  glareSize?: number;
  transitionDuration?: number;
  playOnce?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * React Bits — GlareHover
 * Diagonal specular glare sweep gliding smoothly across cards and interactive elements.
 */
export function GlareHover({
  children,
  width = "100%",
  height = "auto",
  background = "transparent",
  borderRadius = "inherit",
  borderColor = "transparent",
  glareColor = "#f5f4f0",
  glareOpacity = 0.22,
  glareAngle = -35,
  glareSize = 240,
  transitionDuration = 680,
  playOnce = false,
  className = "",
  style = {},
}: GlareHoverProps) {
  const [hovered, setHovered] = useState(false);

  const hex = glareColor.replace("#", "");
  let rgba = glareColor;
  if (/^[\dA-Fa-f]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        width,
        height,
        background,
        borderRadius,
        borderColor,
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        if (!playOnce) setHovered(false);
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background: `linear-gradient(${glareAngle}deg, hsla(0,0%,0%,0) 58%, ${rgba} 72%, hsla(0,0%,0%,0) 100%)`,
          backgroundSize: `${glareSize}% ${glareSize}%, 100% 100%`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: hovered ? "100% 100%" : "-100% -100%",
          transition: `${transitionDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      />
      {children}
    </div>
  );
}
