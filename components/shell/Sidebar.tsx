import Image from "next/image";
import { Suspense } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { brand } from "@/config/brand";
import { Link } from "@/i18n/navigation";
import { NavLinks } from "./NavLinks";
import { SidebarCollapseButton } from "./SidebarCollapseButton";
import type { ShellNavGroup } from "./nav";

/** Desktop (lg+) sticky, collapsible sidebar — 252px / 68px (05b §4). */
export function Sidebar({
  groups,
  homeLabel,
  navLabel,
}: {
  groups: ShellNavGroup[];
  homeLabel: string;
  navLabel: string;
}) {
  return (
    <aside className="app-sidebar sticky top-0 hidden h-dvh shrink-0 flex-col overflow-hidden border-r border-border bg-surface lg:flex">
      <div className="flex h-14 shrink-0 items-center px-5">
        <Link href="/" className="min-w-0">
          <Wordmark />
          <span className="sr-only"> — {homeLabel}</span>
        </Link>
      </div>

      <nav aria-label={navLabel} className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-3">
        {/* Pathname-dependent: streams in for products added at runtime (not prerendered). */}
        <Suspense fallback={null}>
          <NavLinks groups={groups} />
        </Suspense>
      </nav>

      <div className="flex shrink-0 flex-col gap-2 border-t border-border p-3">
        <div className="flex items-center gap-3 px-1">
          <Image
            src={brand.avatar}
            alt=""
            width={32}
            height={32}
            sizes="32px"
            className="size-8 shrink-0 scale-[1.06] rounded-full object-cover ring-1 ring-border"
          />
          <div data-sidebar-label className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-medium text-fg">{brand.personName}</p>
            <p className="text-micro truncate text-fg-muted">{brand.role}</p>
          </div>
        </div>
        <SidebarCollapseButton />
      </div>
    </aside>
  );
}
