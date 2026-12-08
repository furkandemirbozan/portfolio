"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useLocale } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { openProductAdmin } from "./events";

/** Owner controls on the detail page. Both open the same password-gated dialog. */
export function ProductAdminButtons({ slug }: { slug: string }) {
  const en = useLocale() === "en";
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => openProductAdmin({ mode: "edit", slug })}
        className={buttonClasses({ variant: "ghost", size: "sm", className: "min-h-11 lg:min-h-9" })}
      >
        <Pencil aria-hidden />
        {en ? "Edit" : "Düzenle"}
      </button>
      <button
        type="button"
        onClick={() => openProductAdmin({ mode: "delete", slug })}
        className={buttonClasses({ variant: "ghost", size: "sm", className: "min-h-11 lg:min-h-9" })}
      >
        <Trash2 aria-hidden />
        {en ? "Remove" : "Kaldır"}
      </button>
    </div>
  );
}
