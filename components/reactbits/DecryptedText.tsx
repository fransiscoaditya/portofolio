"use client";

import { useEffect, useRef, useState } from "react";

interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: "start" | "end" | "center";
  characters?: string;
  className?: string;
  parentClassName?: string;
  encryptedClassName?: string;
  animateOn?: "view" | "hover" | "both";
}

/**
 * React Bits — DecryptedText
 * Precision glyph-cipher reveal on viewport enter or pointer hover.
 */
export function DecryptedText({
  text,
  speed = 42,
  maxIterations = 10,
  sequential = true,
  revealDirection = "start",
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_·",
  className = "",
  parentClassName = "",
  encryptedClassName = "text-[#c7a974]/70",
  animateOn = "view",
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState<string>(text);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [isScrambling, setIsScrambling] = useState<boolean>(false);
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(new Set());
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    let currentIteration = 0;

    const getNextIndex = (revealedSet: Set<number>): number => {
      const textLength = text.length;
      switch (revealDirection) {
        case "start":
          return revealedSet.size;
        case "end":
          return textLength - 1 - revealedSet.size;
        case "center": {
          const middle = Math.floor(textLength / 2);
          const offset = Math.floor(revealedSet.size / 2);
          const nextIndex =
            revealedSet.size % 2 === 0 ? middle + offset : middle - offset - 1;
          if (nextIndex >= 0 && nextIndex < textLength && !revealedSet.has(nextIndex)) {
            return nextIndex;
          }
          for (let i = 0; i < textLength; i++) {
            if (!revealedSet.has(i)) return i;
          }
          return 0;
        }
      }
    };

    const shuffleText = (originalText: string, currentRevealed: Set<number>): string =>
      originalText
        .split("")
        .map((char, i) => {
          if (char === " " || char === "[" || char === "]" || char === "·") return char;
          if (currentRevealed.has(i)) return originalText[i];
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join("");

    if (isHovering) {
      let localRevealed = new Set<number>();
      interval = setInterval(() => {
        setIsScrambling(true);
        if (sequential) {
          if (localRevealed.size < text.length) {
            const nextIndex = getNextIndex(localRevealed);
            localRevealed = new Set(localRevealed);
            localRevealed.add(nextIndex);
            setRevealedIndices(localRevealed);
            setDisplayText(shuffleText(text, localRevealed));
          } else {
            clearInterval(interval);
            setIsScrambling(false);
            setDisplayText(text);
          }
        } else {
          setDisplayText(shuffleText(text, localRevealed));
          currentIteration++;
          if (currentIteration >= maxIterations) {
            clearInterval(interval);
            setIsScrambling(false);
            setDisplayText(text);
          }
        }
      }, speed);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isHovering, text, speed, maxIterations, sequential, revealDirection, characters]);

  useEffect(() => {
    if (animateOn !== "view" && animateOn !== "both") return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setIsHovering(true);
            setHasAnimated(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [animateOn, hasAnimated]);

  const hoverProps =
    animateOn === "hover" || animateOn === "both"
      ? {
          onMouseEnter: () => {
            setRevealedIndices(new Set());
            setIsHovering(true);
          },
          onMouseLeave: () => {
            setIsHovering(false);
            setIsScrambling(false);
            setDisplayText(text);
          },
        }
      : {};

  return (
    <span
      ref={containerRef}
      className={`inline-block whitespace-pre-wrap ${parentClassName}`}
      {...hoverProps}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {displayText.split("").map((char, index) => {
          const isRevealedOrDone =
            revealedIndices.has(index) || !isScrambling || !isHovering;
          return (
            <span
              key={index}
              className={isRevealedOrDone ? className : encryptedClassName}
            >
              {char}
            </span>
          );
        })}
      </span>
    </span>
  );
}
