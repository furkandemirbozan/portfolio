"use client";

import { Share2, X } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { siteUrl } from "@/lib/seo";
import { CopyLinkButton } from "./CopyLinkButton";
import { QrImage } from "./QrImage";
import { shareStrings } from "./strings";

const subscribeNoop = () => () => {};
const canNativeShare = () => typeof navigator !== "undefined" && typeof navigator.share === "function";

/**
 * Share modal: QR (portfolio home), current page link + copy, native Web Share when available.
 * Native <dialog> + showModal(): focus is contained, the page is inert, Esc closes, focus returns
 * to the opener. Labelled by its title/description. Only the panel fades in; the QR never animates.
 */
export function ShareDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = shareStrings(useLocale());
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();
  const [pageUrl, setPageUrl] = useState("");
  const nativeShare = useSyncExternalStore(subscribeNoop, canNativeShare, () => false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setPageUrl(window.location.href);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  async function share() {
    try {
      await navigator.share({ title: document.title, url: pageUrl || window.location.href });
    } catch {
      /* cancelled */
    }
  }

  const display = siteUrl.replace(/^https?:\/\//, "");

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[min(92vw,380px)] max-w-none rounded-card border border-border bg-surface p-0 text-fg shadow-pop opacity-100 transition-[opacity,scale] duration-200 ease-out backdrop:bg-black/50 starting:open:scale-[0.97] starting:open:opacity-0"
    >
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id={titleId} className="text-[16px] font-semibold tracking-[-0.01em]">
              {s.dialogTitle}
            </h2>
            <p id={descId} className="mt-1 text-[13px] text-fg-muted">
              {s.dialogDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={s.close}
            className={buttonClasses({ variant: "ghost", size: "icon", className: "-mr-2 -mt-1" })}
          >
            <X aria-hidden />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2">
          <QrImage size={200} alt={`${s.qrAlt}: ${display}`} />
          <p className="text-center text-[12px] text-fg-muted">{s.qrCaption}</p>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[12px] text-fg-muted" htmlFor={`${titleId}-url`}>
            {s.linkLabel}
          </label>
          <div className="flex items-center gap-2">
            <input
              id={`${titleId}-url`}
              readOnly
              value={pageUrl}
              onFocus={(e) => e.currentTarget.select()}
              className="h-9 min-w-0 flex-1 rounded-control border border-border bg-elevated px-3 font-mono text-[12px] text-fg-muted pointer-coarse:text-[16px]"
            />
            <CopyLinkButton url={pageUrl || undefined} label={s.copyLink} copiedLabel={s.copied} />
          </div>
          {nativeShare ? (
            <button type="button" onClick={share} className={buttonClasses({ variant: "primary", size: "sm", className: "mt-1 w-full" })}>
              <Share2 aria-hidden />
              {s.nativeShare}
            </button>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
