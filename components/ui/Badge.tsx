import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

/** Product status (05 §6 StatusBadge). Labels come from messages `status.*`. */
export type BadgeStatus = "private" | "live" | "open" | "anon" | "soon" | "neutral";

const dot: Partial<Record<BadgeStatus, string>> = {
  live: "bg-pos",
  open: "bg-pos",
};

/** Non-interactive pill. Never animated (05 §7.7 #4). */
export function Badge({
  status = "neutral",
  children,
  className,
}: {
  status?: BadgeStatus;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-micro inline-flex h-6 items-center gap-1.5 rounded-full border border-border-strong bg-elevated px-2.5 text-fg-muted",
        className,
      )}
    >
      {status === "private" ? <Lock aria-hidden className="size-3" /> : null}
      {dot[status] ? <span aria-hidden className={cn("size-1.5 rounded-full", dot[status])} /> : null}
      {children}
    </span>
  );
}
