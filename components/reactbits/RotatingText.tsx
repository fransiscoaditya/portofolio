"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface RotatingTextProps {
  texts: string[];
  rotationInterval?: number;
  className?: string;
}

/**
 * React Bits — RotatingText
 * Kinetic phrase rotation with crisp, immediate mount & non-collapsing crossfade.
 */
export function RotatingText({
  texts,
  rotationInterval = 2800,
  className = "",
}: RotatingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (texts.length <= 1) return;
    const id = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => clearInterval(id);
  }, [texts.length, rotationInterval]);

  const activeText = texts[currentIndex] ?? "";

  return (
    <span className={`inline-flex relative overflow-hidden items-center min-h-[1.25em] ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeText}
          className="inline-block whitespace-nowrap"
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {activeText}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
