"use client";

import { Pencil, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { openProductAdmin } from "@/components/admin/events";
import { useUnlocked } from "@/components/admin/unlock";
import { Link, usePathname } from "@/i18n/navigation";
import { cn, tone } from "@/lib/utils";
import { NavIcon } from "./NavIcon";
import type { ShellNavGroup, ShellNavItem } from "./nav";
import { sectionToAnchor, useActiveSection } from "./useScrollSpy";

/**
 * Active state. Real paths: locale-less pathname equals the item path.
 * Home anchors (`/#id`): scroll-spy (T21) — the section in view, mapped via sectionToAnchor.
 */
export function isActive(item: ShellNavItem, pathname: string, section: string | null = null) {
  if (item.disabled) return false;
  const anchor = section === null ? "" : (sectionToAnchor[section] ?? section);
  const hash = item.href.split("#")[1];
  if (hash !== undefined) return pathname === "/" && section !== null && anchor === hash;
  if (item.href === "/" && pathname === "/") return anchor === "";
  return item.href === pathname;
}

/** Grouped vertical nav used by the desktop sidebar and the mobile drawer (05b §4). */
export function NavLinks({
  groups,
  onNavigate,
}: {
  groups: ShellNavGroup[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const section = useActiveSection();
  const t = useTranslations("shell");
  const unlocked = useUnlocked();

  return (
    <div className="flex flex-col gap-5">
      {groups.map((group) => (
        <div key={group.id}>
          <p
            data-sidebar-label
            className="mb-1.5 px-3 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-fg-muted"
          >
            {group.label}
          </p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item, idx) => {
              const active = isActive(item, pathname, section);
              if (item.child) {
                return <ChildLink key={item.id} item={item} active={active} onNavigate={onNavigate} />;
              }
              // Parent of the open sub-product (T41): brighter text, no bar/background —
              // keeps the family visible when the sidebar is collapsed and children are hidden.
              const childActive = familyOf(group.items, idx).some((c) => isActive(c, pathname, section));
              const inner = (
                <>
                  {active ? (
                    <span
                      aria-hidden
                      className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-accent"
                    />
                  ) : null}
                  <span className="relative grid size-5 shrink-0 place-items-center">
                    <NavIcon name={item.icon} className="size-[18px]" />
                    {item.tint ? (
                      <span
                        aria-hidden
                        className="tone-dot absolute -right-0.5 -bottom-0.5 size-1.5 rounded-full ring-2 ring-surface"
                        style={tone(item.tint)}
                      />
                    ) : null}
                  </span>
                  <span data-sidebar-label className="truncate">
                    {item.label}
                  </span>
                </>
              );
              const cls = cn(
                "relative flex h-9 items-center gap-3 rounded-control px-3 text-[13px] font-medium",
                "transition-[background-color,color] duration-200 ease-hover",
                // Scroll-spy changes are instant (05 §7.7 #2); only hover fades.
                active
                  ? "bg-overlay text-fg transition-none"
                  : childActive
                    ? "text-fg hover:bg-overlay"
                    : "text-fg-muted hover:bg-overlay hover:text-fg",
                item.disabled && "cursor-default border border-dashed border-border-strong text-fg-muted hover:bg-transparent hover:text-fg-muted",
              );
              return (
                <li key={item.id} className="group/row relative">
                  {item.slug ? <EditPencil slug={item.slug} label={`${t("editProduct")}: ${item.label}`} /> : null}
                  {item.disabled ? (
                    <span className={cls} title={item.label} aria-disabled="true">
                      {inner}
                    </span>
                  ) : (
                    <Link
                      href={item.href}
                      className={cls}
                      title={item.label}
                      aria-current={active ? (item.href.includes("#") ? "location" : "page") : undefined}
                      onClick={onNavigate}
                    >
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
            {group.id === "products" && unlocked ? (
              <li>
                <button
                  type="button"
                  onClick={() => {
                    openProductAdmin({ mode: "create" });
                    onNavigate?.();
                  }}
                  title={t("newProduct")}
                  className="flex h-11 w-full items-center gap-3 rounded-control border border-dashed border-border-strong px-3 text-[13px] font-medium text-fg-muted transition-[background-color,color] duration-200 ease-hover hover:bg-overlay hover:text-fg lg:h-9"
                >
                  <span className="grid size-5 shrink-0 place-items-center">
                    <Plus aria-hidden className="size-[18px]" strokeWidth={1.75} />
                  </span>
                  <span data-sidebar-label className="truncate">
                    {t("newProduct")}
                  </span>
                </button>
              </li>
            ) : null}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Children that directly follow the item at `idx` (config puts sub-products under their parent). */
function familyOf(items: ShellNavItem[], idx: number): ShellNavItem[] {
  const out: ShellNavItem[] = [];
  for (let i = idx + 1; i < items.length && items[i].child; i++) out.push(items[i]);
  return out;
}

/**
 * Nested sub-product row (T41): tree elbow from the parent's icon, smaller text, tone dot
 * instead of an icon. ≥44px tall in the drawer (<lg), 32px in the desktop sidebar.
 * Hidden when the sidebar is collapsed (tokens.css → [data-nav-child]).
 */
function ChildLink({
  item,
  active,
  onNavigate,
}: {
  item: ShellNavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  const t = useTranslations("shell");
  return (
    <li data-nav-child className="group/row relative">
      {item.slug ? <EditPencil slug={item.slug} label={`${t("editProduct")}: ${item.label}`} /> : null}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-2 left-[21px] h-[calc(50%+0.5rem)] w-2.5 rounded-bl-[6px] border-b border-l border-border-strong"
      />
      <Link
        href={item.href}
        title={item.label}
        aria-current={active ? "page" : undefined}
        onClick={onNavigate}
        className={cn(
          "relative ml-8 flex h-11 items-center gap-2.5 rounded-control pr-3 pl-2.5 text-[12.5px] font-medium lg:h-8",
          "transition-[background-color,color] duration-200 ease-hover",
          active ? "bg-overlay text-fg transition-none" : "text-fg-muted hover:bg-overlay hover:text-fg",
        )}
      >
        {active ? (
          <span aria-hidden className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-accent" />
        ) : null}
        {item.tint ? (
          <span aria-hidden className="tone-dot size-1.5 shrink-0 rounded-full" style={tone(item.tint)} />
        ) : null}
        <span className="truncate">{item.label}</span>
      </Link>
    </li>
  );
}

/** Small edit pencil next to a product row: hover/focus on desktop, always visible in the drawer. */
function EditPencil({ slug, label }: { slug: string; label: string }) {
  // Owner-only: hidden until the header lock is opened.
  if (!useUnlocked()) return null;
  return (
    <button
      type="button"
      data-sidebar-label
      aria-label={label}
      title={label}
      onClick={() => openProductAdmin({ mode: "edit", slug })}
      className="absolute top-1/2 right-1 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-control text-fg-muted hover:bg-overlay hover:text-fg focus-visible:opacity-100 lg:size-7 lg:opacity-0 lg:group-hover/row:opacity-100"
    >
      <Pencil aria-hidden className="size-3.5" />
    </button>
  );
}
