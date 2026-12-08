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

  const fade = "col-start-1 row-start-1 flex items-center gap-1.5 transition-[opacity,visibility] duration-150 ease-hover";

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "pressable grid h-11 shrink-0 place-items-center rounded-control [transition-property:transform] bg-accent-soft px-4 text-[14px] font-semibold text-accent-text hover:bg-[color-mix(in_oklab,var(--accent-text)_16%,transparent)]",
        className,
      )}
    >
      <span aria-hidden={copied} className={cn(fade, copied && "invisible opacity-0")}>
        <Link2 aria-hidden className="size-3.5" />
        {label}
      </span>
      <span aria-hidden={!copied} className={cn(fade, "text-accent-text", !copied && "invisible opacity-0")}>
        <Check aria-hidden className="size-3.5" />
        {copiedLabel}
      </span>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
}
