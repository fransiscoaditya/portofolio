"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export interface FlowingMenuItem {
  href: string;
  label: string;
  index: string;
  note: string;
  marqueeItems: string[];
}

interface FlowingMenuProps {
  items: FlowingMenuItem[];
  className?: string;
}

/**
 * React Bits — FlowingMenu
 * Liquid directional curtain glide with kinetic scrolling preview marquee on hover.
 */
export function FlowingMenu({ items, className = "" }: FlowingMenuProps) {
  return (
    <div className={`w-full border-t border-white/10 ${className}`}>
      {items.map((item) => (
        <FlowingRow key={item.href} item={item} />
      ))}
    </div>
  );
}

function FlowingRow({ item }: { item: FlowingMenuItem }) {
  const rowRef = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);
  const [edge, setEdge] = useState<"top" | "bottom">("bottom");

  const findClosestEdge = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!rowRef.current) return "bottom" as const;
    const rect = rowRef.current.getBoundingClientRect();
    const y = e.clientY - rect.top;
    return y < rect.height / 2 ? "top" : "bottom";
  };

  return (
    <Link
      ref={rowRef}
      href={item.href}
      data-cursor="view"
      onMouseEnter={(e) => {
        setEdge(findClosestEdge(e));
        setHovered(true);
      }}
      onMouseLeave={(e) => {
        setEdge(findClosestEdge(e));
        setHovered(false);
      }}
      className="group relative block overflow-hidden border-b border-white/10 py-9 md:py-14 px-2 sm:px-4 select-none"
    >
      {/* Default static layer */}
      <div
        className={`relative z-10 flex items-baseline justify-between gap-6 transition-all duration-300 ${
          hovered ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
        }`}
      >
        <div className="flex items-baseline gap-4 md:gap-8">
          <span className="font-mono text-xs tracking-[0.2em] text-[#a1a1aa]">
            {item.index}
          </span>
          <span className="font-display text-[13vw] md:text-[7.5vw] leading-none text-[#f5f4f0]">
            {item.label}
          </span>
        </div>

        <div className="hidden sm:flex flex-col items-end gap-1.5">
          <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#a1a1aa]">
            {item.note}
          </span>
          <span className="font-mono text-xs tracking-[0.18em] text-[#c7a974]">
            JELAJAHI →
          </span>
        </div>
      </div>

      {/* Liquid Flowing Marquee overlay sliding from entry edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center bg-[#f5f4f0] text-[#0a0a0a] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: hovered
            ? "translateY(0%)"
            : edge === "top"
            ? "translateY(-102%)"
            : "translateY(102%)",
        }}
      >
        <div className="flex w-max animate-rb-marquee items-center">
          {[0, 1, 2, 3].map((repeatIdx) => (
            <div key={repeatIdx} className="flex items-center shrink-0">
              {item.marqueeItems.map((entry, idx) => (
                <span key={`${repeatIdx}-${idx}`} className="flex items-center">
                  <span className="font-display text-[9vw] md:text-[4.75vw] leading-none uppercase tracking-tight px-6 md:px-8">
                    {entry}
                  </span>
                  <span className="text-[#9e7d47] text-xl md:text-2xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
