import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Tech chip: static, no icon, no hover, no animation (05 §6). */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "text-micro inline-flex h-6 items-center rounded-chip border border-border bg-overlay px-2 text-fg",
        className,
      )}
    >
      {children}
    </span>
  );
}
