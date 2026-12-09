import { Suspense, type ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ProductAdminHost } from "@/components/admin/ProductAdminHost";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileBottomNav } from "./MobileBottomNav";
import { Sidebar } from "./Sidebar";
import { SkipLink } from "./SkipLink";
import { getShellNav } from "./nav";

/**
 * App frame (05b §4, lotlist structure) shared by the (marketing) route group today and
 * the future (app) group — one shell, same tokens (05 §11.3).
 *
 *  lg+:  [ sticky sidebar 252/68 ] [ sticky h-14 header / main max-w-1320 / footer ]
 *  <lg:  header (menu → left drawer) / main / fixed bottom nav
 */
/** Nav-driven parts read product data per request → streamed inside Suspense (static shell). */
async function SidebarSlot({ homeLabel, navLabel }: { homeLabel: string; navLabel: string }) {
  return <Sidebar groups={await getShellNav()} homeLabel={homeLabel} navLabel={navLabel} />;
}
async function HeaderSlot({ homeLabel }: { homeLabel: string }) {
  return <Header groups={await getShellNav()} homeLabel={homeLabel} />;
}
async function BottomNavSlot({ label }: { label: string }) {
  const items = (await getShellNav()).flatMap((g) => g.items).filter((i) => i.mobile);
  return <MobileBottomNav items={items} label={label} />;
}

export async function AppFrame({ children }: { children: ReactNode }) {
  const t = await getTranslations("a11y");

  return (
    <>
      <SkipLink />
      <ProductAdminHost />
      <div className="flex min-h-svh">
        <Suspense
          fallback={<div aria-hidden className="app-sidebar sticky top-0 hidden h-dvh shrink-0 border-r border-border bg-surface lg:block" />}
        >
          <SidebarSlot homeLabel={t("home")} navLabel={t("primaryNav")} />
        </Suspense>
        <div className="flex min-w-0 flex-1 flex-col">
          <Suspense fallback={<div aria-hidden className="sticky top-0 z-30 h-14 shrink-0 border-b border-border bg-bg" />}>
            <HeaderSlot homeLabel={t("home")} />
          </Suspense>
          <main
            id="main"
            tabIndex={-1}
            className="mx-auto w-full max-w-content flex-1 px-4 pt-5 pb-[calc(72px+env(safe-area-inset-bottom))] outline-none sm:px-6 sm:pt-7 lg:px-8 lg:pb-0"
          >
            {children}
            <Footer />
          </main>
        </div>
      </div>
      <Suspense fallback={null}>
        <BottomNavSlot label={t("primaryNav")} />
      </Suspense>
    </>
  );
}
