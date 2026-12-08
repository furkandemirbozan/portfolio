"use client";

import { Check, Link2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Copy a URL (defaults to the current page). Label crossfades "Copy link" → "Copied" in 150ms;
 * both states share one grid cell so the width never changes (same pattern as CopyEmailButton).
 */
export function CopyLinkButton({
  url,
  label,
  copiedLabel,
  className,
}: {
  url?: string;
  label: string;
  copiedLabel: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url ?? window.location.href);
    } catch {
      return; // clipboard blocked — the URL stays visible and selectable
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }

  const fade = "col-start-1 row-start-1 flex items-center gap-1.5 transition-opacity duration-150 ease-hover";

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "pressable grid h-9 shrink-0 place-items-center rounded-control border border-border-strong bg-surface px-3 text-[13px] font-medium text-fg-muted hover:bg-elevated hover:text-fg",
        className,
      )}
    >
      <span aria-hidden={copied} className={cn(fade, copied && "opacity-0")}>
        <Link2 aria-hidden className="size-3.5" />
        {label}
      </span>
      <span aria-hidden={!copied} className={cn(fade, "text-accent-text", !copied && "opacity-0")}>
        <Check aria-hidden className="size-3.5" />
        {copiedLabel}
      </span>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
}
