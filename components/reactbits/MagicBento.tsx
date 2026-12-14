"use client";

import { useRef, useState, type ReactNode } from "react";

export interface MagicBentoItem {
  id: string;
  label: string;
  title: string;
  description: string;
  accent?: string;
  metric?: ReactNode;
  tags?: string[];
  colSpan?: string;
}

interface MagicBentoProps {
  items: MagicBentoItem[];
  className?: string;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/**
 * React Bits — MagicBento
 * Interactive architectural grid with unified cursor spotlight, gold rim illumination,
 * magnetic micro-elevation, and click-triggered light waves.
 */
export function MagicBento({ items, className = "" }: MagicBentoProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 ${className}`}>
      {items.map((item) => (
        <MagicBentoCard key={item.id} item={item} />
      ))}
    </div>
  );
}

function MagicBentoCard({ item }: { item: MagicBentoItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      onClick={handleClick}
      className={`group relative rounded-2xl border border-white/[0.08] bg-[#0d0d0f] p-7 sm:p-8 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#c7a974]/35 cursor-pointer select-none ${
        item.colSpan ?? ""
      }`}
    >
      {/* Dynamic spotlight fill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${pos.x}px ${pos.y}px, rgba(199,169,116,0.16), transparent 55%)`,
        }}
      />

      {/* Luminous gold perimeter highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, rgba(199,169,116,0.55), transparent 50%)`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />

      {/* Click light ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-[#c7a974]/25 animate-ping"
          style={{
            left: r.x - 40,
            top: r.y - 40,
            width: 80,
            height: 80,
            animationDuration: "650ms",
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col h-full justify-between gap-7">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#c7a974] uppercase">
            {item.label}
          </span>
          {item.accent && (
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#a1a1aa] uppercase">
              {item.accent}
            </span>
          )}
        </div>

        <div className="space-y-3">
          {item.metric && (
            <div className="font-display text-4xl md:text-5xl text-[#f5f4f0] leading-none tracking-[0.02em] mb-3">
              {item.metric}
            </div>
          )}
          <h3 className="font-display text-xl md:text-2xl tracking-[0.02em] leading-[1.15] text-[#f5f4f0] group-hover:text-[#c7a974] transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-[#a1a1aa] leading-relaxed">
            {item.description}
          </p>
        </div>

        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
            {item.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] tracking-[0.1em] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#d4d4d8]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
