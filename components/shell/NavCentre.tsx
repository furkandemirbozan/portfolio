"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { isActive } from "./navActive";
import type { ShellNavItem } from "./nav";
import { useActiveSection } from "./useScrollSpy";

/**
 * nav-centre (v2): the home sections as words in the middle of the bar (≥1024px).
 * Scroll-spy only moves a 2px cobalt underline — instantly, never animated.
 * On a project page "Projects" is the parent location (aria-current="true").
 */
export function NavCentre({ items, label }: { items: ShellNavItem[]; label: string }) {
  const pathname = usePathname();
  const section = useActiveSection();
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const parent = item.href === "/#projects" && pathname.startsWith("/projects/");
          const active = parent || isActive(item, pathname, section);
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={parent ? "true" : active ? "location" : undefined}
                className={cn(
                  "nav-link inline-flex h-11 items-center px-3 text-[14px] font-medium transition-colors duration-200 ease-hover",
                  active ? "text-fg" : "text-fg-muted hover:text-fg",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
