import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Browser window chrome: 3 dots + mono URL pill. Pure CSS, theme-aware (05 §6). */
export function BrowserFrame({
  url,
  children,
  className,
}: {
  url?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-frame border border-border bg-surface shadow-pop",
        className,
      )}
    >
      <div className="flex h-7 items-center gap-3 border-b border-border bg-elevated px-3">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-border-strong" />
          <span className="size-2 rounded-full bg-border-strong" />
          <span className="size-2 rounded-full bg-border-strong" />
        </div>
        {url ? (
          <span className="text-micro mx-auto max-w-[60%] truncate rounded-full bg-overlay px-3 py-0.5 text-[10px] leading-4 text-fg-muted">
            {url}
          </span>
        ) : null}
        <span aria-hidden className="w-[42px]" />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}
