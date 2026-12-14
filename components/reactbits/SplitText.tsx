"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  splitType?: "chars" | "words";
  fromY?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

/**
 * React Bits — SplitText
 * Masked architectural character/word reveal with expo easing.
 */
export function SplitText({
  text,
  className = "",
  delay = 28,
  duration = 0.65,
  splitType = "chars",
  fromY = 48,
  as: Tag = "div",
}: SplitTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  if (splitType === "words") {
    return (
      <div ref={ref} className="inline-block">
        <Tag className={className} aria-label={text}>
          {words.map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: fromY, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: fromY, opacity: 0 }}
                transition={{
                  duration,
                  delay: (wi * delay) / 1000,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
              {wi < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </Tag>
      </div>
    );
  }

  let charCounter = 0;
  return (
    <div ref={ref} className="inline-block">
      <Tag className={className} aria-label={text}>
        {words.map((word, wi) => (
          <span key={wi} className="inline-flex overflow-hidden align-bottom">
            {word.split("").map((char, ci) => {
              const currentIndex = charCounter++;
              return (
                <motion.span
                  key={`${wi}-${ci}`}
                  className="inline-block will-change-transform"
                  initial={{ y: fromY, opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : { y: fromY, opacity: 0 }}
                  transition={{
                    duration,
                    delay: (currentIndex * delay) / 1000,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
            {wi < words.length - 1 ? <span>{"\u00A0"}</span> : null}
          </span>
        ))}
      </Tag>
    </div>
  );
}
