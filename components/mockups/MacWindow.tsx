import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** macOS window: traffic lights + centred title. Colours from theme tokens (no hex). */
export function MacWindow({
  title,
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[12px] border border-border-strong bg-surface shadow-pop",
        className,
      )}
    >
      <div className="relative flex h-7 items-center border-b border-border bg-elevated px-3">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-neg" />
          <span className="size-2.5 rounded-full bg-warn" />
          <span className="size-2.5 rounded-full bg-pos" />
        </div>
        {title ? (
          <span className="absolute inset-x-16 truncate text-center text-[11px] font-medium text-fg-muted">
            {title}
          </span>
        ) : null}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
