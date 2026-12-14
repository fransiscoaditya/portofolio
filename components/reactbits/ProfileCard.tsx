"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";

interface ProfileCardProps {
  avatarUrl: string;
  name: string;
  title: string;
  handle: string;
  status?: string;
  location?: string;
  contactText?: string;
  onContactClick?: () => void;
  href?: string;
}

const tiltSpring = { damping: 24, stiffness: 170, mass: 1 };

/**
 * React Bits — ProfileCard
 * Bespoke 3D tilted holographic collector's card featuring champagne foil reflection
 * and glass nameplate over portrait photography.
 */
export function ProfileCard({
  avatarUrl,
  name,
  title,
  handle,
  status = "Available ●",
  location = "Semarang, ID",
  contactText = "CONTACT ↗",
  href,
}: ProfileCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), tiltSpring);
  const rotateY = useSpring(useMotionValue(0), tiltSpring);
  const scale = useSpring(1, tiltSpring);
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((py - 0.5) * -14);
    rotateY.set((px - 0.5) * 14);
    setPointer({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    setPointer((p) => ({ ...p, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseEnter={() => scale.set(1.02)}
      onMouseLeave={handleLeave}
      className="relative w-full max-w-[420px] mx-auto [perspective:1000px]"
    >
      {/* Ambient aura behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[28px] opacity-55 blur-2xl transition-opacity duration-500"
        style={{
          background: pointer.active
            ? `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(199,169,116,0.34), rgba(199,169,116,0.04) 65%)`
            : "radial-gradient(circle at 50% 40%, rgba(199,169,116,0.16), transparent 70%)",
        }}
      />

      <motion.div
        style={{ rotateX, rotateY, scale }}
        className="relative aspect-[3/4] w-full rounded-[22px] p-[1px] overflow-hidden [transform-style:preserve-3d] shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
      >
        {/* Dynamic holographic border */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: pointer.active
              ? `radial-gradient(380px circle at ${pointer.x}% ${pointer.y}%, rgba(199,169,116,0.9), rgba(245,244,240,0.22) 45%, rgba(255,255,255,0.06))`
              : "linear-gradient(145deg, rgba(199,169,116,0.45), rgba(255,255,255,0.08) 45%, rgba(199,169,116,0.25))",
          }}
        />

        {/* Inner frame */}
        <div className="relative h-full w-full rounded-[21px] overflow-hidden bg-[#0c0c0e]">
          {/* Subtle fine dot matrix behind portrait */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(rgba(199,169,116,0.45) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Top editorial badge */}
          <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
            <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 font-mono text-[10px] tracking-[0.18em] uppercase text-[#c7a974]">
              {location}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-[#c7a974]/30 font-mono text-[10px] tracking-[0.15em] uppercase text-[#f5f4f0] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c7a974] animate-pulse" />
              {status}
            </span>
          </div>

          {/* Portrait image */}
          <Image
            src={avatarUrl}
            alt={name}
            fill
            priority
            className="object-cover object-top transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 420px"
          />

          {/* Holographic metallic sheen following pointer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 mix-blend-color-dodge transition-opacity duration-300"
            style={{
              opacity: pointer.active ? 0.42 : 0.12,
              background: `
                radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(235,212,167,0.45), transparent 52%),
                linear-gradient(125deg, transparent 25%, rgba(199,169,116,0.22) 48%, rgba(255,255,255,0.28) 52%, transparent 72%)
              `,
            }}
          />

          {/* Bottom dark fade for legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/95 via-black/55 to-transparent z-10"
          />

          {/* Bottom frosted nameplate */}
          <div className="absolute bottom-3.5 inset-x-3.5 z-20 rounded-xl bg-black/60 backdrop-blur-xl border border-white/12 p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-lg leading-none tracking-[0.02em] text-[#f5f4f0] truncate">
                {name}
              </p>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#c7a974] uppercase mt-1 truncate">
                @{handle} · {title}
              </p>
            </div>
            {href && (
              <a
                href={href}
                className="shrink-0 px-3 py-2 rounded-lg bg-[#f5f4f0] text-[#0a0a0a] hover:bg-[#c7a974] transition-colors font-mono text-[10px] font-bold tracking-[0.14em] uppercase whitespace-nowrap"
              >
                {contactText}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
