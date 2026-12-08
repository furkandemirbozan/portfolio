import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

/**
 * Identity slot — the ONLY place the brand renders (05 §11.4). When
 * `brand.productName` is set it shows the product name + "by <person>".
 * Elements marked `data-sidebar-label` hide when the sidebar is collapsed;
 * `compact` hides the name below `sm` (mobile header).
 */
export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-fg text-[11px] font-semibold tracking-[-0.02em] text-bg"
      >
        {brand.monogram}
      </span>
      <span
        data-sidebar-label
        className={cn("min-w-0 flex-col leading-tight", compact ? "hidden sm:flex" : "flex")}
      >
        <span className="truncate text-[14px] font-medium text-fg">
          {brand.productName ?? brand.personName}
        </span>
        {brand.productName ? (
          <span className="truncate text-[11px] text-fg-muted">by {brand.personName}</span>
        ) : null}
      </span>
      {/* Below sm the compact name is display:none → keep it in the accessible name. */}
      {compact ? <span className="sr-only sm:hidden">{brand.productName ?? brand.personName}</span> : null}
    </span>
  );
}
