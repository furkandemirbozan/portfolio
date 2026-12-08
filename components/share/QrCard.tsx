"use client";

import { Download } from "lucide-react";
import { useLocale } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { siteUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { CopyLinkButton } from "./CopyLinkButton";
import { QR_PNG, QR_SVG, QrImage } from "./QrImage";
import { shareStrings } from "./strings";

/**
 * Inline QR card for the contact section (05 §4 #7): QR (static, no motion), the site URL,
 * PNG/SVG downloads and copy-link. Always points at the portfolio home (the QR's target).
 */
export function QrCard({ className }: { className?: string }) {
  const s = shareStrings(useLocale());
  const display = siteUrl.replace(/^https?:\/\//, "");
  const dl = buttonClasses({ variant: "secondary", size: "sm", className: "text-fg-muted hover:text-fg" });

  return (
    <div className={cn("card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5", className)}>
      <QrImage size={136} alt={`${s.qrAlt}: ${display}`} />
      <div className="flex min-w-0 flex-col gap-3">
        <div className="min-w-0">
          <p className="text-[14px] font-medium text-fg">{s.cardTitle}</p>
          <p className="mt-0.5 text-[13px] text-fg-muted">{s.cardBody}</p>
          <a
            href={siteUrl}
            className="mt-1.5 block truncate font-mono text-[12px] text-accent-text underline decoration-border-strong underline-offset-4 hover:decoration-current"
          >
            {display}
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyLinkButton url={siteUrl} label={s.copyLink} copiedLabel={s.copied} />
          <a href={QR_PNG} download="furkan-demirbozan-qr.png" className={dl}>
            <Download aria-hidden />
            {s.downloadPng}
          </a>
          <a href={QR_SVG} download="furkan-demirbozan-qr.svg" className={dl}>
            <Download aria-hidden />
            {s.downloadSvg}
          </a>
        </div>
      </div>
    </div>
  );
}
