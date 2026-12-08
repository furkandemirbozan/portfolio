import { getLocale, getTranslations } from "next-intl/server";
import { navGroups, visibleNav, type NavIcon } from "@/config/navigation";

/** Serializable nav item handed to client shell components (labels already translated). */
export type ShellNavItem = {
  id: string;
  href: string;
  label: string;
  icon: NavIcon;
  disabled?: boolean;
  tint?: string;
  mobile?: boolean;
  /** Nested sub-product (T41). */
  child?: boolean;
};

export type ShellNavGroup = { id: string; label: string; items: ShellNavItem[] };

/** Resolve config/navigation.ts into translated groups (server-only). */
export async function getShellNav(): Promise<ShellNavGroup[]> {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  return navGroups.map((g) => ({
    id: g.id,
    label: t(`navGroups.${g.labelKey}`),
    items: visibleNav
      .filter((i) => i.group === g.id)
      .map((i) => ({
        id: i.id,
        href: i.href,
        label: (locale === "en" ? i.labelEn : undefined) ?? i.label ?? (i.labelKey ? t(`nav.${i.labelKey}`) : i.id),
        icon: i.icon,
        disabled: i.disabled,
        tint: i.tint,
        mobile: i.mobile,
        child: i.child,
      })),
  }));
}
