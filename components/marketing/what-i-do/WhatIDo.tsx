import { AppWindow, LayoutDashboard, Server, Sparkles, Workflow, type LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getSite, getSkills, t, type Locale } from "@/lib/content";
import type { WhatIDoArea } from "@/content/site";

const icons: Record<WhatIDoArea["id"], LucideIcon> = {
  integrations: Workflow,
  "automation-ai": Sparkles,
  web: LayoutDashboard,
  native: AppWindow,
  devops: Server,
};

/** "Ne yapıyorum": capability cards (site.whatIDo) + skill groups as static chips (skills.ts). */
export async function WhatIDo() {
  const locale = (await getLocale()) as Locale;
  const tw = await getTranslations("whatIDo");
  const site = getSite();
  const { groups, nameEn } = getSkills();
  const skillName = (s: string) => (locale === "en" ? (nameEn[s] ?? s) : s);

  return (
    <Section id="what-i-do" title={t(site.whatIDo.heading, locale)}>
      <Reveal>
        <ul aria-label={tw("areasLabel")} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {site.whatIDo.areas.map((area, i) => {
            const Icon = icons[area.id];
            return (
              <li
                key={area.id}
                // 5 cards: 3 on the first row, 2 wider ones on the second (lg).
                className={`card p-5 sm:p-6 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2 lg:col-span-3" : ""}`}
              >
                <span className="grid size-9 place-items-center rounded-control bg-accent-soft text-accent-text">
                  <Icon aria-hidden className="size-[18px]" />
                </span>
                <h3 className="text-h3 mt-4">{t(area.title, locale)}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-pretty text-fg-muted">
                  {t(area.body, locale)}
                </p>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Reveal className="mt-10 sm:mt-12">
        <h3 className="text-eyebrow mb-4 text-fg-muted">{t(site.sections.skills, locale)}</h3>
        <dl aria-label={tw("skillsLabel")} className="card divide-y divide-border">
          {groups.map((g) => (
            <div key={g.id} className="grid gap-3 p-5 sm:p-6 lg:grid-cols-[16rem_1fr] lg:gap-8">
              <dt>
                <span className="block text-[14.5px] font-semibold">{t(g.title, locale)}</span>
                {g.note ? (
                  <span className="mt-1 block text-[13px] leading-snug text-fg-muted">{t(g.note, locale)}</span>
                ) : null}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => (
                    <li key={s}>
                      <Chip>{skillName(s)}</Chip>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
