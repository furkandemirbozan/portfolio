import { AppFrame } from "@/components/shell/AppFrame";

/** MarketingShell = lotlist-style app frame (05b §4) around today's portfolio pages. */
export default function MarketingLayout({ children }: LayoutProps<"/[locale]">) {
  return <AppFrame>{children}</AppFrame>;
}
