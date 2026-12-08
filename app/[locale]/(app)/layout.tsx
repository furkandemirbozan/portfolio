import { SiteFrame } from "@/components/shell/SiteFrame";

/**
 * Future super-app area (/apps, /apps/[slug], /account). EMPTY on purpose: no routes yet,
 * nothing links here (05 §11.2, §11.6). Add pages under this group when the product exists.
 */
export default function AppGroupLayout({ children }: LayoutProps<"/[locale]">) {
  return <SiteFrame>{children}</SiteFrame>;
}
