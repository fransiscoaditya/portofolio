"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";

interface CountUpProps {
  to: number;
  from?: number;
  direction?: "up" | "down";
  delay?: number;
  duration?: number;
  className?: string;
  separator?: string;
  decimals?: number;
  padZero?: number;
}

/**
 * React Bits — CountUp
 * Spring-interpolated numeric counter triggered on viewport intersection.
 */
export function CountUp({
  to,
  from = 0,
  direction = "up",
  delay = 0,
  duration = 1.6,
  className = "",
  separator = "",
  decimals = 0,
  padZero = 0,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(direction === "down" ? to : from);

  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);

  const springValue = useSpring(motionValue, { damping, stiffness });
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (!ref.current) return;
    const initial = direction === "down" ? to : from;
    const formatted = decimals > 0 ? initial.toFixed(decimals) : String(initial);
    ref.current.textContent =
      padZero > 0 && decimals === 0 ? formatted.padStart(padZero, "0") : formatted;
  }, [from, to, direction, decimals, padZero]);

  useEffect(() => {
    if (!isInView) return;
    const timeoutId = setTimeout(() => {
      motionValue.set(direction === "down" ? from : to);
    }, delay * 1000);
    return () => clearTimeout(timeoutId);
  }, [isInView, motionValue, direction, from, to, delay]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (!ref.current) return;
      const formatted =
        decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest));
      let result = formatted;
      if (separator && decimals === 0) {
        result = formatted.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
      }
      if (padZero > 0 && decimals === 0) {
        result = result.padStart(padZero, "0");
      }
      ref.current.textContent = result;
    });
    return () => unsubscribe();
  }, [springValue, decimals, separator, padZero]);

  return <span ref={ref} className={className} />;
}
