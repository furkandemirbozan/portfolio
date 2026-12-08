import { SiteFrame } from "@/components/shell/SiteFrame";

/** v2 frame: fixed top bar, full-width sections, closing footer (tasks/09-design-v2.md). */
export default function MarketingLayout({ children }: LayoutProps<"/[locale]">) {
  return <SiteFrame>{children}</SiteFrame>;
}
