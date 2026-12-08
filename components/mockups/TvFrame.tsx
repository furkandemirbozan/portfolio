import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Living-room TV: thin dark bezel, 16:9 screen, static reflection, optional stand and
 * a small remote hint. The screen is always dark (`data-theme="dark"` scopes the tokens),
 * like a real TV in either site theme. Pure CSS/SVG, no assets.
 */
export function TvFrame({
  children,
  stand = true,
  remoteHint = false,
  className,
}: {
  children: ReactNode;
  stand?: boolean;
  remoteHint?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div className="rounded-[10px] bg-neutral-950 p-[1.1%] shadow-pop ring-1 ring-border-strong">
        <div data-theme="dark" className="relative aspect-video overflow-hidden rounded-[4px] bg-bg text-fg">
          {children}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.06),transparent_40%)]"
          />
        </div>
      </div>
      {stand ? (
        <div aria-hidden className="flex flex-col items-center">
          <span className="aspect-[5/3] w-[5%] bg-gradient-to-b from-neutral-800 to-neutral-900" />
          <span className="aspect-[60/1.6] min-h-[3px] w-[32%] rounded-full bg-neutral-800 ring-1 ring-border-strong" />
        </div>
      ) : null}
      {remoteHint ? (
        <svg
          aria-hidden
          viewBox="0 0 24 64"
          className="absolute right-[-1%] bottom-0 hidden w-[3.2%] min-w-4 translate-x-full sm:block"
        >
          <rect x="1" y="1" width="22" height="62" rx="9" className="fill-elevated stroke-border-strong" strokeWidth="1.5" />
          <circle cx="12" cy="16" r="6" className="fill-none stroke-fg-subtle" strokeWidth="1.5" />
          <circle cx="12" cy="16" r="2" className="fill-fg-subtle" />
          <rect x="7" y="30" width="10" height="3" rx="1.5" className="fill-fg-subtle/60" />
          <rect x="7" y="37" width="10" height="3" rx="1.5" className="fill-fg-subtle/60" />
          <circle cx="12" cy="50" r="2.5" className="fill-neg" />
        </svg>
      ) : null}
    </div>
  );
}
