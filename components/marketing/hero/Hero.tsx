import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/Button";
import { brand } from "@/config/brand";
import { getSite, t, type Locale } from "@/lib/content";
import { heroEntranceCss } from "./hero-entrance";
import { HeroSeen, heroSeenScript } from "./HeroSeen";

const delay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

/**
 * Hero A "Opening credits" (05 §8) in the lotlist frame (05b §4).
 * Server component: all text is in the static HTML (LCP = the name), the entrance is CSS.
 * No <Reveal> here — first-screen content never waits for an observer.
 */
export async function Hero() {
  const locale = (await getLocale()) as Locale;
  const tr = await getTranslations("hero");
  const ta = await getTranslations("actions");
  const site = getSite();
  const city = t(site.location, locale).split(",")[0];

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="hero-glow -mx-4 scroll-mt-20 px-4 pt-10 pb-14 sm:-mx-6 sm:rounded-card sm:px-6 sm:pt-16 sm:pb-20 lg:-mx-8 lg:px-8 lg:pt-20 lg:pb-24"
    >
      <script dangerouslySetInnerHTML={{ __html: heroSeenScript }} />
      <style href="sf-hero-entrance" precedence="default">
        {heroEntranceCss}
      </style>

      <div className="hero-shift flex items-center gap-3">
        <span className="relative block size-11 shrink-0 overflow-hidden rounded-full bg-overlay ring-1 ring-border">
          <Image
            src={brand.avatar}
            alt={tr("avatarAlt")}
            width={44}
            height={44}
            sizes="44px"
            loading="eager"
            className="size-full scale-[1.06] object-cover"
          />
        </span>
        <p className="text-meta text-fg-muted">
          {t(site.title, locale)} <span aria-hidden className="text-fg-muted">·</span> {city}
        </p>
      </div>

      <h1 id="hero-title" className="hero-lead text-display mt-6 sm:mt-8">
        {site.name}
      </h1>

      <div className="hero-shift mt-6 max-w-text sm:mt-8" style={delay(110)}>
        <p className="text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] text-balance sm:text-[1.625rem]">
          {t(site.hero.headline, locale)}
        </p>
        <p className="text-lead mt-3 text-fg-muted">{t(site.hero.subline, locale)}</p>
      </div>

      <div
        className="hero-shift mt-8 flex flex-wrap items-center gap-3"
        style={delay(180)}
        role="group"
        aria-label={tr("ctaGroup")}
      >
        <a href="#featured" className={buttonClasses({ variant: "primary", className: "group" })}>
          {t(site.hero.ctaPrimary, locale)}
          <ArrowRight
            aria-hidden
            className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </a>
        <a href="#contact" className={buttonClasses({ variant: "secondary" })}>
          {t(site.hero.ctaSecondary, locale)}
        </a>
        <a
          href={`/cv/furkan-demirbozan-cv-${locale}.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          type="application/pdf"
          className={buttonClasses({ variant: "ghost" })}
        >
          <FileText aria-hidden />
          {ta("downloadCv")}
        </a>
      </div>

      <HeroSeen />
    </section>
  );
}
