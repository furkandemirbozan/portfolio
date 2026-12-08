import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Scales a mockup like an image: everything inside is sized in `em`, and 1em is a
 * fixed fraction of the canvas width (container query units). A 48em-wide layout
 * therefore looks identical at 280px and at 1200px — no reflow, no overflow.
 */
export function Canvas({
  units = 48,
  className,
  style,
  children,
}: {
  /** How many em fit across the canvas. */
  units?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div className={cn("@container w-full", className)} style={style}>
      <div style={{ fontSize: `calc(100cqw / ${units})` }} className="leading-[1.3]">
        {children}
      </div>
    </div>
  );
}

/** Neutral text placeholder bar (fake copy). */
export function Bar({ w, className, style }: { w: string; className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      className={cn("block h-[0.45em] rounded-full bg-fg-subtle/30", className)}
      style={{ width: w, ...style }}
    />
  );
}

/** `color-mix` tint of a project accent (data-driven colour, 05b §1). */
export function tint(accent: string, pct: number, base = "transparent") {
  return `color-mix(in oklab, ${accent} ${pct}%, ${base})`;
}
