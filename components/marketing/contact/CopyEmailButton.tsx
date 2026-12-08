"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Copy-to-clipboard for the email (05 §9 #5). The only motion: the label/icon crossfades
 * "Copy" → "Copied" in 150ms (state indication). The address itself never moves (05 §7.7 #10).
 * Both states are stacked in one grid cell so the button never changes width.
 */
export function CopyEmailButton({
  email,
  label,
  copiedLabel,
}: {
  email: string;
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // clipboard blocked: the mailto link next to it still works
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
      className="pressable grid h-11 shrink-0 place-items-center rounded-control [transition-property:transform] bg-accent-soft px-4 text-[14px] font-semibold text-accent-text hover:bg-[color-mix(in_oklab,var(--accent-text)_16%,transparent)]"
    >
      <span aria-hidden={copied} className={cn(fade, copied && "invisible opacity-0")}>
        <Copy aria-hidden className="size-3.5" />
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
