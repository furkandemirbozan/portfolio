import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

/**
 * Identity slot — the ONLY place the brand renders (05 §11.4). v2 mark = "wordmark": the name
 * set in the display face after a small cobalt square. When `brand.productName` is set it shows
 * the product name + "by <person>".
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      <span aria-hidden className="size-2.5 shrink-0 bg-accent" />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-[15px] font-semibold tracking-[-0.02em] text-fg">
          {brand.productName ?? brand.personName}
        </span>
        {brand.productName ? (
          <span className="truncate text-[11px] text-fg-muted">by {brand.personName}</span>
        ) : null}
      </span>
    </span>
  );
}
