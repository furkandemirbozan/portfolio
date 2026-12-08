"use client";

import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { buttonClasses } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { cn, tone } from "@/lib/utils";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import type { ShellNavGroup } from "./nav";

/**
 * <1024px: menu button + FULL-SCREEN menu (native <dialog>: focus trap, Esc, inert page).
 * Sections set large, then the products (FD Portföy nested under Lotlist), then language/theme.
 * Opens with a 220ms opacity + 8px rise (@starting-style); closes instantly.
 */
export function SiteMenu({ groups }: { groups: ShellNavGroup[] }) {
  const t = useTranslations("shell");
  const cvLabel = useTranslations("actions")("downloadCv");
  const locale = useLocale();
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => ref.current?.close();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => setOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);
  const [explore, ...rest] = groups;
  const sections = explore.items.filter((i) => i.href !== "/");

  return (
    <>
      <button
        type="button"
        aria-label={t("openMenu")}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
        className={buttonClasses({ variant: "ghost", size: "icon", className: "lg:hidden" })}
      >
        <Menu aria-hidden className="!size-5" />
      </button>
      <dialog
        ref={ref}
        aria-label={t("menu")}
        className="site-menu m-0 h-dvh max-h-none w-screen max-w-none bg-bg p-0 text-fg lg:hidden"
      >
        <div className="flex min-h-full flex-col pb-[max(24px,env(safe-area-inset-bottom))]">
          <div className="wrap flex h-16 shrink-0 items-center justify-between">
            <Link href="/" onClick={close} className="inline-flex min-h-11 items-center">
              <Wordmark />
            </Link>
            <button
              type="button"
              aria-label={t("closeMenu")}
              onClick={close}
              className={buttonClasses({ variant: "ghost", size: "icon" })}
            >
              <X aria-hidden className="!size-5" />
            </button>
          </div>
          <nav aria-label={explore.label} className="wrap mt-6">
            <ul className="flex flex-col">
              {sections.map((item) => (
                <li key={item.id} className="border-b border-border">
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex min-h-14 items-center text-[28px] font-medium tracking-[-0.03em]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {rest.map((g) => (
            <nav key={g.id} aria-label={g.label} className="wrap mt-10">
              <p className="text-meta mb-2 text-fg-muted">{g.label}</p>
              <ul className="flex flex-col">
                {g.items.map((item) =>
                  item.disabled ? (
                    <li key={item.id} className="flex min-h-11 items-center text-[15px] text-fg-muted">
                      <span aria-hidden className="mr-3 size-2 border border-dashed border-border-strong" />
                      {item.label}
                    </li>
                  ) : (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={close}
                        className={cn(
                          "flex min-h-11 items-center gap-3 text-[15px] font-medium",
                          item.child && "pl-6 text-fg-muted",
                        )}
                      >
                        {item.tint ? (
                          <span aria-hidden className="tone-dot size-2 shrink-0" style={tone(item.tint)} />
                        ) : null}
                        {item.child ? <span aria-hidden>+</span> : null}
                        {item.label}
                        <ArrowUpRight aria-hidden className="ml-auto size-4 text-fg-subtle" />
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>
          ))}
          <div className="wrap mt-auto flex flex-wrap items-center gap-2 pt-10">
            <LocaleSwitcher />
            <ThemeToggle />
            <a
              href={`/cv/furkan-demirbozan-cv-${locale}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              type="application/pdf"
              className={buttonClasses({ variant: "secondary", size: "sm", className: "ml-auto" })}
            >
              <FileText aria-hidden />
              {cvLabel}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
