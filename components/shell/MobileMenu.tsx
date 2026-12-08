"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Suspense, useRef } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { buttonClasses } from "@/components/ui/Button";
import { NavLinks } from "./NavLinks";
import type { ShellNavGroup } from "./nav";

/**
 * <lg: menu button + left drawer (native <dialog>: focus trap, Esc, inert page).
 * Enter slides with --ease-drawer (CSS @starting-style); exit is instant.
 */
export function MobileMenu({ groups }: { groups: ShellNavGroup[] }) {
  const t = useTranslations("shell");
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label={t("openMenu")}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className={buttonClasses({ variant: "ghost", size: "icon", className: "lg:hidden" })}
      >
        <Menu aria-hidden />
      </button>
      <dialog
        ref={ref}
        aria-label={t("menu")}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="app-drawer m-0 h-dvh max-h-none w-[min(86vw,300px)] max-w-none border-r border-border bg-surface p-0 text-fg lg:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between px-4">
            <Wordmark />
            <button
              type="button"
              aria-label={t("closeMenu")}
              onClick={close}
              className={buttonClasses({ variant: "ghost", size: "icon" })}
            >
              <X aria-hidden />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
            <Suspense fallback={null}>
              <NavLinks groups={groups} onNavigate={close} />
            </Suspense>
          </nav>
        </div>
      </dialog>
    </>
  );
}
