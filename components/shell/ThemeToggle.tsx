"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { buttonClasses } from "@/components/ui/Button";

/**
 * Dark ⇄ light. Icon is chosen by CSS (data-theme) so there is no mount flash
 * and no hydration mismatch. The icon never rotates/morphs (05 §7.7 #3).
 * Also keeps <meta name="theme-color"> on the SITE theme (T33, ux M5; the boot script in
 * app/[locale]/layout.tsx does the same on load). Values = --bg of each theme (tokens.css).
 */
const THEME_COLOR = { dark: "#0b0c0e", light: "#eef0f3" } as const;

export function ThemeToggle() {
  const t = useTranslations("theme");
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label={t("toggle")}
      title={t("toggle")}
      onClick={() => {
        const next = resolvedTheme === "light" ? "dark" : "light";
        setTheme(next);
        document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", THEME_COLOR[next]));
      }}
      className={buttonClasses({ variant: "ghost", size: "icon" })}
    >
      <Sun aria-hidden className="hidden dark:block" />
      <Moon aria-hidden className="dark:hidden" />
    </button>
  );
}
