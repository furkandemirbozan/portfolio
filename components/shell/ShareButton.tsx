"use client";

import { Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ShareDialog } from "@/components/share/ShareDialog";
import { buttonClasses } from "@/components/ui/Button";

/** Header share button → ShareDialog (QR + copy link + native Web Share when available). */
export function ShareButton() {
  const t = useTranslations("shell");
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("shareTitle")}
        aria-haspopup="dialog"
        title={t("shareTitle")}
        className={buttonClasses({ variant: "ghost", size: "icon" })}
      >
        <Share2 aria-hidden />
      </button>
      <ShareDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
