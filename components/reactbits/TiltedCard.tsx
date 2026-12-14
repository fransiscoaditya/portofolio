"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  showTooltip?: boolean;
  captionText?: string;
}

const springConfig = { damping: 28, stiffness: 180, mass: 1.2 };

/**
 * React Bits — TiltedCard
 * Tactile 3D perspective stage driven by spring physics & cursor-following glare.
 */
export function TiltedCard({
  children,
  className = "",
  rotateAmplitude = 8,
  scaleOnHover = 1.02,
  showTooltip = false,
  captionText = "",
}: TiltedCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(useMotionValue(0), springConfig);
  const rotateY = useSpring(useMotionValue(0), springConfig);
  const scale = useSpring(1, springConfig);
  const tooltipX = useMotionValue(0);
  const tooltipY = useMotionValue(0);
  const tooltipOpacity = useSpring(0, { stiffness: 280, damping: 28 });

  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false });

  function handleMouse(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    rotateX.set((offsetY / (rect.height / 2)) * -rotateAmplitude);
    rotateY.set((offsetX / (rect.width / 2)) * rotateAmplitude);

    tooltipX.set(e.clientX - rect.left + 12);
    tooltipY.set(e.clientY - rect.top - 28);

    setGlarePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  function handleMouseEnter() {
    scale.set(scaleOnHover);
    tooltipOpacity.set(1);
  }

  function handleMouseLeave() {
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
    tooltipOpacity.set(0);
    setGlarePos((prev) => ({ ...prev, active: false }));
  }

  return (
    <div
      ref={ref}
      className={`relative [perspective:900px] ${className}`}
      onMouseMove={handleMouse}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative w-full h-full [transform-style:preserve-3d]"
        style={{ rotateX, rotateY, scale }}
      >
        {children}

        {/* Specular radial glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
          style={{
            opacity: glarePos.active ? 0.3 : 0,
            background: `radial-gradient(360px circle at ${glarePos.x}% ${glarePos.y}%, rgba(245,244,240,0.22), transparent 55%)`,
          }}
        />
      </motion.div>

      {showTooltip && captionText && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute top-0 left-0 z-30 rounded-full bg-[#f5f4f0] px-3 py-1 text-[10px] font-mono tracking-[0.16em] uppercase text-[#0a0a0a] shadow-lg whitespace-nowrap"
          style={{ x: tooltipX, y: tooltipY, opacity: tooltipOpacity }}
        >
          {captionText}
        </motion.div>
      )}
    </div>
  );
}
