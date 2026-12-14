"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

export interface DockItemData {
  label: string;
  shortLabel: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

interface DockProps {
  items: DockItemData[];
  className?: string;
  baseSize?: number;
  magnification?: number;
  distance?: number;
}

/**
 * React Bits — Dock
 * Physics-driven magnification dock with smooth distance scaling and floating labels.
 */
export function Dock({
  items,
  className = "",
  baseSize = 44,
  magnification = 62,
  distance = 130,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={`inline-flex items-end gap-2.5 rounded-2xl bg-[#111114]/90 backdrop-blur-xl border border-white/10 px-3.5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.6)] ${className}`}
    >
      {items.map((item) => (
        <DockIcon
          key={item.label}
          item={item}
          mouseX={mouseX}
          baseSize={baseSize}
          magnification={magnification}
          distance={distance}
        />
      ))}
    </div>
  );
}

function DockIcon({
  item,
  mouseX,
  baseSize,
  magnification,
  distance,
}: {
  item: DockItemData;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  baseSize: number;
  magnification: number;
  distance: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseDistance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseSize };
    return val - (rect.x + rect.width / 2);
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseSize, magnification, baseSize]
  );
  const size = useSpring(targetSize, { mass: 0.12, stiffness: 190, damping: 14 });

  const innerContent = (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#c7a974]/60 hover:bg-[#c7a974]/15 transition-colors cursor-pointer"
    >
      <span className="font-mono text-[10px] md:text-[11px] font-bold tracking-[0.08em] text-[#f5f4f0] uppercase">
        {item.shortLabel}
      </span>

      {/* Floating tooltip */}
      <span
        className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-[#f5f4f0] px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#0a0a0a] whitespace-nowrap shadow-md transition-all duration-150 ${
          hovered ? "opacity-100 -translate-y-0.5" : "opacity-0 translate-y-1"
        }`}
      >
        {item.label}
      </span>
    </motion.div>
  );

  if (item.onClick) {
    return (
      <button type="button" onClick={item.onClick} aria-label={item.label}>
        {innerContent}
      </button>
    );
  }

  return (
    <a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      aria-label={item.label}
    >
      {innerContent}
    </a>
  );
}
