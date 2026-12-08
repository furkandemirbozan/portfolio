"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** TR / EN segmented links. No animation (05 §7.6, §7.7 #2). */
export function LocaleSwitcher() {
  const t = useTranslations("locale");
  const active = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="flex h-11 items-center rounded-control border border-border p-0.5 lg:h-9"
    >
      {routing.locales.map((locale) => {
        const current = locale === active;
        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            aria-current={current ? "true" : undefined}
            className={cn(
              "text-micro grid h-full min-w-11 place-items-center rounded-[7px] px-2 lg:min-w-8",
              current ? "bg-overlay text-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            {t(locale)}
            {/* Name keeps the visible code (WCAG 2.5.3); the hint is in the link's language. */}
            {current ? null : <span className="sr-only"> — {t("switchTo")}</span>}
          </Link>
        );
      })}
    </div>
  );
}
