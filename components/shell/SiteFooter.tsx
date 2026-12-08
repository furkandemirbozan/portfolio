import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cacheLife } from "next/cache";
import { getLocale, getTranslations } from "next-intl/server";
import { CopyEmailButton } from "@/components/marketing/contact/CopyEmailButton";
import {
  GithubIcon,
  LinkedinIcon,
} from "@/components/marketing/contact/BrandIcons";
import { QrCard } from "@/components/share";
import { Wordmark } from "@/components/brand/Wordmark";
import { brand } from "@/config/brand";
import { Link } from "@/i18n/navigation";
import { getSite, t, type Locale } from "@/lib/content";
import type { ShellNavItem } from "./nav";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/**
 * footer.closing (v2): the close and the footer are one block, on every page.
 * Row 1 "close-type": the h2, one line, the email set large (copy), the other channels and the QR.
 * Row 2 "footer-statement": a lit band with ©, the sections and the person.
 * Nothing here animates except hover/press and the copy label crossfade.
 */
export async function SiteFooter({ sections }: { sections: ShellNavItem[] }) {
  const locale = (await getLocale()) as Locale;
  const [tc, ta, tf] = await Promise.all([
    getTranslations("contact"),
    getTranslations("actions"),
    getTranslations("footer"),
  ]);
  const site = getSite();
  const year = await currentYear();
  const cvFile = `furkan-demirbozan-cv-${locale}.pdf`;
  const socials = site.socials.filter((s) => s.url.trim() !== "");
  const socialIcon = {
    github: GithubIcon,
    linkedin: LinkedinIcon,
    x: null,
  } as const;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="closing flex min-h-svh flex-col pt-24 pb-6"
    >
      <div className="wrap flex flex-1 flex-col">
        <div>
          <h2 id="contact-title" className="text-h2">
            {t(site.contact.heading, locale)}
          </h2>
          <p className="text-lead mt-3 max-w-text text-fg-muted">
            {t(site.contact.body, locale)}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${site.email}`}
              className="link min-w-0 text-[clamp(1.375rem,0.6rem+3.4vw,3.25rem)] leading-tight font-medium tracking-[-0.035em] break-all"
            >
              {site.email}
            </a>
            <CopyEmailButton
              email={site.email}
              label={tc("copyEmail")}
              copiedLabel={tc("copied")}
            />
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-6">
            <dl className="grid content-start gap-x-6 gap-y-4 sm:grid-cols-2 lg:col-span-5">
              <Channel label={t(site.contact.phoneLabel, locale)}>
                <a
                  href={`tel:${site.phone.e164}`}
                  className="num inline-flex min-h-11 items-center hover:text-accent-text"
                >
                  {site.phone.display}
                </a>
              </Channel>
              {socials.map((s) => {
                const Icon = socialIcon[s.id];
                return (
                  <Channel
                    key={s.id}
                    label={s.label}
                    icon={Icon ? <Icon className="size-3.5 shrink-0" /> : null}
                  >
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 max-w-full min-w-0 items-center gap-2 hover:text-accent-text"
                    >
                      <span className="truncate">
                        {s.url
                          .replace(/^https?:\/\/(www\.)?/, "")
                          .replace(/\/$/, "")}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 text-fg-subtle group-hover:text-accent-text"
                      />
                      <span className="sr-only">{tc("external")}</span>
                    </a>
                  </Channel>
                );
              })}
              <Channel label={ta("downloadCv")}>
                <a
                  href={`/cv/${cvFile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  type="application/pdf"
                  className="group inline-flex min-h-11 max-w-full min-w-0 items-center gap-2 hover:text-accent-text"
                >
                  <span className="truncate">{cvFile}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-fg-subtle group-hover:text-accent-text"
                  />
                </a>
              </Channel>
            </dl>
            <div className="lg:col-span-6 lg:col-start-7">
              <QrCard />
            </div>
          </div>
        </div>

        {/* footer-statement: the last line, on the same ground and the same two lines as above. */}
        <div className="mt-auto grid gap-4 pt-6 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center self-start"
            >
              <Wordmark />
            </Link>
            <p className="text-[13px] text-fg-muted">
              © <span className="num">{year}</span> {brand.personName}.{" "}
              {tf("rights")}
            </p>
          </div>
          <ul className="flex flex-wrap content-start gap-x-5 lg:col-span-6 lg:col-start-7">
            {sections.map((s) => (
              <li key={s.id}>
                <Link
                  href={s.href}
                  className="inline-flex min-h-11 items-center text-[14px] text-fg-muted hover:text-fg"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function Channel({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-meta flex items-center gap-1.5 text-fg-muted">
        {label}
        {icon}
      </dt>
      <dd className="min-w-0 text-[16px] font-medium">{children}</dd>
    </div>
  );
}
