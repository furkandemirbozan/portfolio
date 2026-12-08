import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Page section with the lotlist PageHeader pattern (05b §2):
 * eyebrow (11px, accent-text) → title (22/28px semibold) → description (13.5/14px muted).
 * `id` is the anchor target used by config/navigation.ts — keep ids stable.
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  actions,
  className,
  children,
}: {
  id: string;
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  const headingId = title ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("scroll-mt-20 py-12 sm:py-16 lg:py-20", className)}
    >
      {title || eyebrow ? (
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div className="max-w-text">
            {eyebrow ? <p className="text-eyebrow mb-2 text-accent-text">{eyebrow}</p> : null}
            {title ? (
              <h2 id={headingId} className="text-page-title">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="text-page-desc mt-2 text-fg-muted">{description}</p>
            ) : null}
          </div>
          {actions}
        </header>
      ) : null}
      {children}
    </section>
  );
}
