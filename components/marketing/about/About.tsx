import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getExperience, getSite, t, type Locale } from "@/lib/content";

/**
 * "Hakkımda": long about text + compact mono "credits" table (05 §5.6, idea from hero C).
 * Every value is derived from content/ — nothing is written here.
 */
export async function About() {
  const locale = (await getLocale()) as Locale;
  const ta = await getTranslations("about");
  const site = getSite();
  const { experience, education } = getExperience();

  const currentJob = experience.find((e) => e.end === null);
  const currentStudy = education.find((e) => e.end === null && e.kind === "education");

  const rows: { key: string; label: string; value: string }[] = [
    { key: "role", label: ta("role"), value: t(site.title, locale) },
    { key: "location", label: ta("location"), value: t(site.location, locale) },
    ...(currentJob
      ? [{ key: "now", label: ta("now"), value: `${t(currentJob.role, locale)} · ${currentJob.org}` }]
      : []),
    ...(currentStudy
      ? [{ key: "studying", label: ta("studying"), value: `${t(currentStudy.role, locale)} · ${currentStudy.org}` }]
      : []),
    {
      key: "languages",
      label: ta("languages"),
      value: site.languages.map((l) => `${t(l.name, locale)} (${t(l.level, locale)})`).join(" · "),
    },
  ];

  return (
    <Section id="about" title={t(site.about.heading, locale)}>
      <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        <div className="flex max-w-text flex-col gap-4 text-[15.5px] leading-[1.7] text-fg-muted">
          {t(site.about.long, locale).map((p, i) => (
            <p key={i} className={i === 0 ? "text-pretty text-fg" : "text-pretty"}>
              {p}
            </p>
          ))}
        </div>

        <aside aria-labelledby="about-credits" className="lg:pt-1">
          <h3 id="about-credits" className="text-eyebrow mb-4 text-fg-muted">
            {ta("credits")}
          </h3>
          <dl className="card divide-y divide-border">
            {rows.map((r) => (
              <div key={r.key} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 px-4 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:px-5">
                <dt className="text-meta pt-px text-fg-muted">{r.label}</dt>
                <dd className="text-[14px] leading-snug text-pretty">{r.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Reveal>
    </Section>
  );
}
