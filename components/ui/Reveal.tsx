import type { ElementType, ReactNode } from "react";

/**
 * Once-only scroll entrance (05 §7.5). Server component: it only stamps `data-reveal`.
 * The observer is the inline boot script in app/[locale]/layout.tsx (vanilla, runs before
 * paint, independent of React hydration — T33 motion M4); CSS lives in styles/tokens.css.
 * - Content is hidden only when <html class="js">, which the boot script sets only after its
 *   observer exists → visible without JS, on script failure, and in print.
 * - Reduced motion: 200ms opacity only, no translate, no delay (tokens.css).
 * - Use on a section's header block + its main group only — never per paragraph/chip,
 *   never on first-screen content (hero, featured shelf, detail header).
 */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className,
  children,
}: {
  as?: ElementType;
  /** ms; keep ≤300 inside a group (05 §7.3 budget). Ignored under reduced motion. */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      data-reveal=""
      // The boot script adds data-revealed before hydration; React must not warn about it.
      suppressHydrationWarning
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
