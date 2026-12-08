import { getTranslations } from "next-intl/server";
import { About } from "@/components/marketing/about/About";
import { Experience } from "@/components/marketing/experience/Experience";
import { Hero } from "@/components/marketing/hero/Hero";
import { Featured, ProjectIndex } from "@/components/marketing/projects";
import { WhatIDo } from "@/components/marketing/what-i-do/WhatIDo";

/**
 * Landing page (v2). Section order + ids are fixed (config/navigation.ts anchors):
 * hero → featured → projects → what-i-do → experience → about; contact is the closing footer
 * (components/shell/SiteFooter.tsx). Every section is one or two screens, parted by space only.
 */
export default async function HomePage() {
  const ts = await getTranslations("sections");
  return (
    <>
      <Hero />
      <Featured />
      <ProjectIndex title={ts("projects")} />
      <WhatIDo />
      <Experience />
      <About />
    </>
  );
}
