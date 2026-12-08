import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { SkipLink } from "./SkipLink";
import { getShellNav } from "./nav";

/**
 * v2 page frame (tasks/09-design-v2.md): header.nav (fixed bar) · main · footer.closing.
 * No sidebar, no bottom nav. Shared by the (marketing) group and the future (app) group.
 */
export async function SiteFrame({ children }: { children: ReactNode }) {
  const groups = await getShellNav();
  const sections = groups[0].items.filter((i) => i.href !== "/");
  return (
    <>
      <SkipLink />
      <SiteHeader groups={groups} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter sections={sections} />
    </>
  );
}
