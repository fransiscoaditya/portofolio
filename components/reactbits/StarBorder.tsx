"use client";

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type StarBorderProps<T extends ElementType = "button"> = {
  as?: T;
  className?: string;
  innerClassName?: string;
  color?: string;
  speed?: string;
  thickness?: number;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "color" | "className" | "children">;

/**
 * React Bits — StarBorder
 * Travelling orbital stardust glint tracing the perimeter of premium CTA controls.
 */
export function StarBorder<T extends ElementType = "button">({
  as,
  className = "",
  innerClassName = "",
  color = "#c7a974",
  speed = "5.5s",
  thickness = 1,
  children,
  ...rest
}: StarBorderProps<T>) {
  const Component = as || "button";

  return (
    <Component
      className={`relative inline-block overflow-hidden rounded-full group ${className}`}
      style={{ padding: `${thickness}px` }}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute w-[300%] h-[50%] opacity-75 bottom-[-11px] right-[-250%] rounded-full animate-rb-star-bottom z-0"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 14%)`,
          animationDuration: speed,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute w-[300%] h-[50%] opacity-75 top-[-11px] left-[-250%] rounded-full animate-rb-star-top z-0"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 14%)`,
          animationDuration: speed,
        }}
      />
      <span
        className={`relative z-10 flex items-center justify-center rounded-full bg-[#0e0e10] border border-white/15 group-hover:border-[#c7a974]/60 transition-colors ${innerClassName}`}
      >
        {children}
      </span>
    </Component>
  );
}
