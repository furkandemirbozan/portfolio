import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { About } from "@/components/marketing/about/About";
import { Contact } from "@/components/marketing/contact/Contact";
import { Experience } from "@/components/marketing/experience/Experience";
import { Hero } from "@/components/marketing/hero/Hero";
import { FeaturedProjects, ProjectGrid } from "@/components/marketing/projects";
import { WhatIDo } from "@/components/marketing/what-i-do/WhatIDo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getSite, t, type Locale } from "@/lib/content";

/**
 * Landing page. Section order + ids are fixed (05 §5, config/navigation.ts anchors):
 * hero → featured → projects → what-i-do → experience → about → contact.
 * T22's FeaturedProjects / ProjectGrid render content only; the <Section id> wrapper
 * (anchor + heading) lives here so the ids stay owned by one file.
 */
export default async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const site = getSite();

  return (
    <>
      <Hero />
      {/* First screen at ≥900px tall (and the LCP image at 1920×1200) → never behind a Reveal
          (05 §7.5, T30 M1). */}
      <Section id="featured" title={t(site.sections.featured, locale)}>
        {/* Product data is read per request (lib/products/store.ts) → streamed. */}
        <Suspense fallback={<div className="min-h-[60svh]" />}>
          <FeaturedProjects />
        </Suspense>
      </Section>
      <Section id="projects" title={t(site.sections.projects, locale)}>
        <Reveal>
          <Suspense fallback={<div className="min-h-[40svh]" />}>
            <ProjectGrid />
          </Suspense>
        </Reveal>
      </Section>
      <WhatIDo />
      <Experience />
      <About />
      <Contact />
    </>
  );
}
