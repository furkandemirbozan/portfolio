import { Suspense } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { Link } from "@/i18n/navigation";
import { AccountSlot } from "./AccountSlot";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileMenu } from "./MobileMenu";
import { ShareButton } from "./ShareButton";
import { ThemeToggle } from "./ThemeToggle";
import type { ShellNavGroup } from "./nav";

/**
 * Sticky h-14 header (05b §4): mobile menu + wordmark (<lg) · utilities right.
 * Slots are flex, not fixed-width — adding items never breaks the layout.
 * The header never hides/animates on scroll (05 §7.7 #2).
 */
export function Header({ groups, homeLabel }: { groups: ShellNavGroup[]; homeLabel: string }) {
  return (
    <header className="app-header sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-bg px-[max(1rem,env(safe-area-inset-left))] sm:px-6 lg:bg-bg/80 lg:px-8 lg:backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-0.5 lg:hidden">
        <MobileMenu groups={groups} />
        {/* Accessible name = the visible name (WCAG 2.5.3) + the destination. */}
        <Link href="/" className="inline-flex min-h-11 min-w-11 items-center justify-center sm:justify-start">
          <Wordmark compact />
          <span className="sr-only"> — {homeLabel}</span>
        </Link>
      </div>
      <div className="ml-auto flex items-center gap-1 lg:gap-1.5">
        <Suspense fallback={null}>
          <LocaleSwitcher />
        </Suspense>
        <ThemeToggle />
        <ShareButton />
        <AccountSlot />
      </div>
    </header>
  );
}
