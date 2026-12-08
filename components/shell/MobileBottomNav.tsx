"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { NavIcon } from "./NavIcon";
import { isActive } from "./NavLinks";
import { useActiveSection } from "./useScrollSpy";
import type { ShellNavItem } from "./nav";

/** <lg fixed bottom nav (05b §4). Items = config entries with `mobile: true` (≤5). */
export function MobileBottomNav({ items, label }: { items: ShellNavItem[]; label: string }) {
  const pathname = usePathname();
  const section = useActiveSection();
  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex h-16 max-w-lg items-stretch justify-around px-2">
        {items.map((item) => {
          // The bottom nav has no per-project items: on /projects/* the "Projects" tab is the
          // parent location (T33, ux m4). aria-current="true" — it is not this exact page.
          const parent = item.href === "/#projects" && pathname.startsWith("/projects/");
          const active = parent || isActive(item, pathname, section);
          return (
            <li key={item.id} className="flex flex-1">
              <Link
                href={item.href}
                aria-current={parent ? "true" : active ? (item.href.includes("#") ? "location" : "page") : undefined}
                className={cn(
                  "flex flex-1 flex-col items-center justify-center gap-1 text-[10.5px] font-medium",
                  active ? "text-accent-text" : "text-fg-muted",
                )}
              >
                <span
                  className={cn(
                    "grid h-7 w-12 place-items-center rounded-full",
                    active && "bg-accent-soft",
                  )}
                >
                  <NavIcon name={item.icon} className="size-[18px]" />
                </span>
                <span className="max-w-full truncate">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
