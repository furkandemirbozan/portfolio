import { getLocale, getTranslations } from "next-intl/server";
import { getSite, getSkills, t, type Locale } from "@/lib/content";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Ne yapıyorum" (two screens, .g2): screen 1 — the five areas as a numbered list on two columns,
 * no cards; screen 2 — the skill groups as mono columns (skills.ts). Static: nothing animates.
 */
export async function WhatIDo() {
  const locale = (await getLocale()) as Locale;
  const tw = await getTranslations("whatIDo");
  const site = getSite();
  const { groups, nameEn } = getSkills();
  const skillName = (s: string) => (locale === "en" ? (nameEn[s] ?? s) : s);

  return (
    <section id="what-i-do" aria-labelledby="what-i-do-title" className="section" style={{ "--h": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="g2-row1">
        <h2 id="what-i-do-title" className="text-h2">
          {t(site.whatIDo.heading, locale)}
        </h2>
        <ol aria-label={tw("areasLabel")} className="mt-10 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-12">
          {site.whatIDo.areas.map((area, i) => (
            <li
              key={area.id}
              className={`grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2 border-t border-border py-6 lg:col-span-6 ${i === 4 ? "sm:col-span-2 lg:col-span-12" : ""}`}
            >
              <span className="text-index pt-1 text-accent-text">{pad(i + 1)}</span>
              <div>
                <h3 className="text-h3">{t(area.title, locale)}</h3>
                <p className="mt-2 max-w-[60ch] text-[15.5px] leading-relaxed text-pretty text-fg-muted">
                  {t(area.body, locale)}
                </p>
              </div>
            </li>
          ))}
        </ol>
        </div>

        <div className="g2-row2">
          <h3 className="text-meta text-fg-muted">{t(site.sections.skills, locale)}</h3>
          <dl aria-label={tw("skillsLabel")} className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {groups.map((g) => (
              <div key={g.id} className="border-t-2 border-fg pt-4">
                <dt>
                  <span className="block text-[16px] font-semibold">{t(g.title, locale)}</span>
                  {g.note ? (
                    <span className="mt-1 block text-[13.5px] leading-snug text-fg-muted">{t(g.note, locale)}</span>
                  ) : null}
                </dt>
                <dd className="mt-4">
                  <ul className="flex flex-col gap-1.5">
                    {g.skills.map((s) => (
                      <li key={s} className="font-mono text-[13px] leading-snug">
                        {skillName(s)}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
