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
export async function AppFrame({ children }: { children: ReactNode }) {
  const [groups, t] = await Promise.all([getShellNav(), getTranslations("a11y")]);
  const mobileItems = groups.flatMap((g) => g.items).filter((i) => i.mobile);

  return (
    <>
      <SkipLink />
      <ProductAdminHost />
      <div className="flex min-h-svh">
        <Sidebar groups={groups} homeLabel={t("home")} navLabel={t("primaryNav")} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Header groups={groups} homeLabel={t("home")} />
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
        <MobileBottomNav items={mobileItems} label={t("primaryNav")} />
      </Suspense>
    </>
  );
}
