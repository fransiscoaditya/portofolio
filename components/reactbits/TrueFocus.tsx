"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface TrueFocusProps {
  sentence?: string;
  separator?: string;
  manualMode?: boolean;
  blurAmount?: number;
  borderColor?: string;
  glowColor?: string;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
  className?: string;
  itemClassName?: string;
}

/**
 * React Bits — TrueFocus
 * Signature architectural corner-bracket focus tracker (matches Aditya's Javanese bracket motif!).
 */
export function TrueFocus({
  sentence = "Web Architecture|Mobile Systems|Full-Stack|On-Device AI",
  separator = "|",
  manualMode = false,
  blurAmount = 1.2,
  borderColor = "#c7a974",
  glowColor = "rgba(199, 169, 116, 0.55)",
  animationDuration = 0.45,
  pauseBetweenAnimations = 2.0,
  className = "",
  itemClassName = "",
}: TrueFocusProps) {
  const words = sentence.split(separator).map((w) => w.trim()).filter(Boolean);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lastActiveIndex, setLastActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    if (!manualMode && words.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
      }, (animationDuration + pauseBetweenAnimations) * 1000);
      return () => clearInterval(interval);
    }
  }, [manualMode, animationDuration, pauseBetweenAnimations, words.length]);

  useEffect(() => {
    const updatePosition = () => {
      const parentEl = containerRef.current;
      const wordEl = wordRefs.current[currentIndex];
      if (!parentEl || !wordEl) return;
      const parentRect = parentEl.getBoundingClientRect();
      const activeRect = wordEl.getBoundingClientRect();
      setFocusRect({
        x: activeRect.left - parentRect.left,
        y: activeRect.top - parentRect.top,
        width: activeRect.width,
        height: activeRect.height,
      });
    };

    const raf = requestAnimationFrame(updatePosition);
    window.addEventListener("resize", updatePosition);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updatePosition);
    };
  }, [currentIndex, words.length]);

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-wrap gap-x-6 gap-y-3 items-center py-1 select-none ${className}`}
    >
      {words.map((word, index) => {
        const isActive = index === currentIndex;
        return (
          <span
            key={word + index}
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            className={`relative cursor-pointer px-3 py-1 transition-[filter,color,opacity] ${itemClassName}`}
            style={{
              filter: isActive ? "blur(0px)" : `blur(${blurAmount}px)`,
              opacity: isActive ? 1 : 0.6,
              transitionDuration: `${animationDuration}s`,
            }}
            onMouseEnter={() => {
              setLastActiveIndex(currentIndex);
              setCurrentIndex(index);
            }}
            onMouseLeave={() => {
              if (manualMode && lastActiveIndex !== null) {
                setCurrentIndex(lastActiveIndex);
              }
            }}
          >
            {word}
          </span>
        );
      })}

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 box-border"
        animate={{
          x: focusRect.x,
          y: focusRect.y,
          width: focusRect.width,
          height: focusRect.height,
          opacity: focusRect.width > 0 ? 1 : 0,
        }}
        transition={{ duration: animationDuration, ease: [0.16, 1, 0.3, 1] }}
      >
        <span
          className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2"
          style={{ borderColor, filter: `drop-shadow(0 0 6px ${glowColor})` }}
        />
        <span
          className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2"
          style={{ borderColor, filter: `drop-shadow(0 0 6px ${glowColor})` }}
        />
        <span
          className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2"
          style={{ borderColor, filter: `drop-shadow(0 0 6px ${glowColor})` }}
        />
        <span
          className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2"
          style={{ borderColor, filter: `drop-shadow(0 0 6px ${glowColor})` }}
        />
      </motion.div>
    </div>
  );
}
