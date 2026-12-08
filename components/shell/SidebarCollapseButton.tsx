"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

const COOKIE = "sf_sidebar";

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-sidebar"] });
  return () => mo.disconnect();
}
const getCollapsed = () => document.documentElement.getAttribute("data-sidebar") === "collapsed";

/** Toggles <html data-sidebar="collapsed"> and persists it in a cookie (read pre-paint in the root layout). */
export function SidebarCollapseButton() {
  const t = useTranslations("shell");
  const collapsed = useSyncExternalStore(subscribe, getCollapsed, () => false);

  function toggle() {
    const next = !collapsed;
    const root = document.documentElement;
    if (next) root.setAttribute("data-sidebar", "collapsed");
    else root.removeAttribute("data-sidebar");
    document.cookie = `${COOKIE}=${next ? "collapsed" : "expanded"}; path=/; max-age=31536000; samesite=lax`;
  }

  const label = collapsed ? t("expand") : t("collapse");
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={collapsed}
      className="pressable grid size-8 shrink-0 place-items-center rounded-control text-fg-muted hover:bg-overlay hover:text-fg"
    >
      {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
    </button>
  );
}
