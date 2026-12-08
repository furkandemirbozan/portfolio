import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Phone outline, 9:19.5, with a dynamic-island pill. Pure CSS. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19.5] rounded-[2.2rem] border border-border-strong bg-elevated p-[3.5%] shadow-pop",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-border bg-bg">
        <span
          aria-hidden
          className="absolute top-[1.6%] left-1/2 z-10 h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-fg/90 dark:bg-black"
        />
        {children}
      </div>
    </div>
  );
}
