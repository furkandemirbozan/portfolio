import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { BrowserFrame } from "@/components/mockups/BrowserFrame";
import { buttonClasses } from "@/components/ui/Button";
import { brand } from "@/config/brand";
import { Link } from "@/i18n/navigation";
import { getFeatured, getSite, projectTitle, t, type Locale } from "@/lib/content";
import { HeroSeen, heroSeenScript } from "./HeroSeen";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Hero "split" (v2, taste deal): words on the left (span 5), the real product on the right
 * (span 6, start 7) — Lotlist's live screen in a browser window — with one opaque float card
 * (the owner's photo, name, role) on its lower left.
 * Server component: all text is static HTML. Entrance = CSS, transform only (tokens.css §7):
 * nothing starts at opacity 0; once per visit (HeroSeen); none under reduced motion.
 */
export async function Hero() {
  const locale = (await getLocale()) as Locale;
  const tr = await getTranslations("hero");
  const site = getSite();
  const city = t(site.location, locale).split(",")[0];
  const lead = getFeatured()[0];
  const img = lead.images[0];
  const shot = img.lead ?? { src: img.src, width: img.width ?? 1200, height: img.height ?? 800 };
  const host = lead.links.live ? new URL(lead.links.live).host : undefined;

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      data-enter=""
      className="hero hero--split hero-ground relative flex min-h-svh flex-col pt-[96px] pb-8 lg:pt-[120px] lg:pb-16"
    >
      <script dangerouslySetInnerHTML={{ __html: heroSeenScript }} />
      <div className="wrap grid flex-1 items-start gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-6">
        <div className="hero-text lg:col-span-5">
          <p className="enter-rise text-meta text-fg-muted">
            {site.name} <span aria-hidden>·</span> {t(site.title, locale)} <span aria-hidden>·</span> {city}
          </p>
          <h1 id="hero-title" className="enter-rise text-display mt-4" style={delay(40)}>
            {t(site.hero.headline, locale)}
          </h1>
          <p className="hero__lead enter-rise text-lead mt-6 max-w-[42ch] text-fg-muted" style={delay(90)}>
            {t(site.hero.subline, locale)}
          </p>
          <div
            className="btn-row enter-rise mt-8 flex flex-col gap-3 sm:flex-row"
            style={delay(140)}
            role="group"
            aria-label={tr("ctaGroup")}
          >
            <a href="#featured" className={buttonClasses({ variant: "primary", className: "group" })}>
              {t(site.hero.ctaPrimary, locale)}
              <ArrowDown
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
            <a href="#contact" className={buttonClasses({ variant: "secondary" })}>
              {t(site.hero.ctaSecondary, locale)}
            </a>
          </div>
        </div>

        <div className="hero__media enter-media relative lg:col-span-6 lg:col-start-7 lg:h-full">
          <BrowserFrame url={host} className="rounded-frame lg:flex lg:h-full lg:flex-col">
            <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px]">
              <Image
                src={shot.src}
                alt={img.alt[locale]}
                width={shot.width}
                height={shot.height}
                priority
                sizes="(min-width: 1280px) 628px, (min-width: 1024px) 50vw, 100vw"
                className="size-full object-cover object-[0%_0%]"
              />
            </div>
          </BrowserFrame>
          {/* The one float card: who builds it. Opaque, flat, a hairline; never covers the subject. */}
          <div className="absolute -bottom-6 left-4 flex w-[min(300px,calc(100%-2rem))] items-center gap-3 rounded-card border border-border bg-elevated p-3 sm:left-6">
            <span className="relative block size-11 shrink-0 overflow-hidden rounded-full bg-overlay">
              <Image
                src={brand.avatar}
                alt={tr("avatarAlt")}
                width={44}
                height={44}
                sizes="44px"
                className="size-full scale-[1.06] object-cover"
              />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[14px] font-semibold">{site.name}</span>
              <span className="mt-1 flex items-center gap-1.5 text-[12.5px] text-fg-muted">
                <span aria-hidden className="relative inline-flex size-2">
                  <span className="breathe absolute inset-0 rounded-full bg-pos" />
                  <span className="relative size-2 rounded-full bg-pos" />
                </span>
                <span className="truncate">
                  {t(site.title, locale)} · {city}
                </span>
              </span>
            </span>
          </div>
        </div>
      </div>
      {/* Docked strip (≥1024px): the four featured products as a quiet index under the hero. */}
      <div className="wrap mt-16 hidden lg:block">
        <ul className="grid grid-cols-4 gap-6 border-t border-border pt-4">
          {getFeatured().map((p, i) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="group flex min-h-11 flex-col gap-0.5">
                <span className="text-index text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[15px] font-semibold tracking-[-0.01em] group-hover:text-accent-text">
                  {projectTitle(p, locale)}
                </span>
                <span className="truncate text-[13px] text-fg-muted">{p.category[locale]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <HeroSeen />
    </section>
  );
}
