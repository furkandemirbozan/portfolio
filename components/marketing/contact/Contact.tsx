import type { ComponentType, ReactNode, SVGProps } from "react";
import { ArrowUpRight, AtSign, FileText, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getSite, t, type Locale } from "@/lib/content";
import type { SocialLink } from "@/content/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { QrCard } from "@/components/share";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const socialIcons: Record<SocialLink["id"], IconType> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: ArrowUpRight, // no X glyph in lucide 1.x; slot is empty today (Q6)
};

/** "İletişim": channels (mailto / tel / socials) + QR card. Nothing here animates (05 §7.7 #10). */
export async function Contact() {
  const locale = (await getLocale()) as Locale;
  const tc = await getTranslations("contact");
  const ta = await getTranslations("actions");
  const cvFile = `furkan-demirbozan-cv-${locale}.pdf`;
  const site = getSite();
  const socials = site.socials.filter((s) => s.url.trim() !== "");

  return (
    <Section
      id="contact"
      title={t(site.contact.heading, locale)}
      description={t(site.contact.body, locale)}
    >
      <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6">
        <ul aria-label={tc("channels")} className="card divide-y divide-border self-start">
          <Row
            icon={AtSign}
            label={t(site.contact.emailLabel, locale)}
            action={
              <CopyEmailButton email={site.email} label={tc("copyEmail")} copiedLabel={tc("copied")} />
            }
          >
            <a href={`mailto:${site.email}`} className="min-w-0 break-all hover:text-accent-text">
              {site.email}
            </a>
          </Row>
          <Row icon={Phone} label={t(site.contact.phoneLabel, locale)}>
            <a href={`tel:${site.phone.e164}`} className="num hover:text-accent-text">
              {site.phone.display}
            </a>
          </Row>
          {socials.map((s) => (
            <Row key={s.id} icon={socialIcons[s.id]} label={s.label}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-w-0 items-center gap-1 hover:text-accent-text"
              >
                <span className="truncate">{s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 shrink-0 text-fg-subtle group-hover:text-accent-text"
                />
                <span className="sr-only">{tc("external")}</span>
              </a>
            </Row>
          ))}
          <Row icon={FileText} label={ta("downloadCv")}>
            <a
              href={`/cv/${cvFile}`}
              target="_blank"
              rel="noopener noreferrer"
              type="application/pdf"
              className="group inline-flex min-w-0 items-center gap-1 hover:text-accent-text"
            >
              <span className="truncate">{cvFile}</span>
              <ArrowUpRight aria-hidden className="size-3.5 shrink-0 text-fg-subtle group-hover:text-accent-text" />
            </a>
          </Row>
        </ul>

        <QrCard className="self-start" />
      </Reveal>
    </Section>
  );
}

function Row({
  icon: Icon,
  label,
  action,
  children,
}: {
  icon: IconType;
  label: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="flex min-h-16 flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-5">
      <span className="grid size-9 shrink-0 place-items-center rounded-control bg-overlay text-fg-muted">
        <Icon aria-hidden className="size-4" />
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <p className="text-meta text-fg-muted">{label}</p>
          <div className="mt-0.5 flex min-w-0 items-center text-[15px] font-medium">{children}</div>
        </div>
        {action}
      </div>
    </li>
  );
}
