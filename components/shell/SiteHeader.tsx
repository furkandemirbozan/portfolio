import { FileText } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Wordmark } from "@/components/brand/Wordmark";
import { buttonClasses } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { AccountSlot } from "./AccountSlot";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { NavCentre } from "./NavCentre";
import { ShareButton } from "./ShareButton";
import { SiteMenu } from "./SiteMenu";
import { ThemeToggle } from "./ThemeToggle";
import type { ShellNavGroup } from "./nav";

/**
 * header.nav (v2, nav-centre): one fixed, opaque 64px bar with a hairline, on the page's .wrap.
 * Left: wordmark · centre (≥1024): the sections · right: language, theme, share/QR, CV.
 * Never hides, blurs, shrinks or changes colour on scroll.
 */
export async function SiteHeader({ groups }: { groups: ShellNavGroup[] }) {
  const [t, ta, locale] = await Promise.all([getTranslations("a11y"), getTranslations("actions"), getLocale()]);
  const sections = groups[0].items.filter((i) => i.href !== "/");
  return (
    <header className="nav site-nav">
      <div className="wrap grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="inline-flex min-h-11 min-w-0 items-center justify-self-start">
          <Wordmark />
          <span className="sr-only"> — {t("home")}</span>
        </Link>
        <NavCentre items={sections} label={t("primaryNav")} />
        <div className="flex items-center justify-end gap-1">
          <div className="hidden items-center gap-1 lg:flex">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
          <ShareButton />
          <AccountSlot />
          <a
            href={`/cv/furkan-demirbozan-cv-${locale}.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            type="application/pdf"
            className={buttonClasses({ variant: "secondary", size: "sm", className: "hidden sm:inline-flex" })}
          >
            <FileText aria-hidden />
            {ta("downloadCv")}
          </a>
          <SiteMenu groups={groups} />
        </div>
      </div>
    </header>
  );
}
