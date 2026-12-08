import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";
import { getExperience, getSite, t, type Locale } from "@/lib/content";

/**
 * "Hakkımda": the first paragraph set large, the rest as body text; beside it the owner's
 * photograph and the mono "credits" table. Every value comes from content/.
 */
export async function About() {
  const locale = (await getLocale()) as Locale;
  const ta = await getTranslations("about");
  const th = await getTranslations("hero");
  const site = getSite();
  const { experience, education } = getExperience();

  const currentJob = experience.find((e) => e.end === null);
  const currentStudy = education.find((e) => e.end === null && e.kind === "education");

  const rows: { key: string; label: string; value: string }[] = [
    { key: "role", label: ta("role"), value: t(site.title, locale) },
    { key: "location", label: ta("location"), value: t(site.location, locale) },
    ...(currentJob ? [{ key: "now", label: ta("now"), value: `${t(currentJob.role, locale)} · ${currentJob.org}` }] : []),
    ...(currentStudy
      ? [{ key: "studying", label: ta("studying"), value: `${t(currentStudy.role, locale)} · ${currentStudy.org}` }]
      : []),
    {
      key: "languages",
      label: ta("languages"),
      value: site.languages.map((l) => `${t(l.name, locale)} (${t(l.level, locale)})`).join(" · "),
    },
  ];
  const [first, ...rest] = t(site.about.long, locale);

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <h2 id="about-title" className="text-h2">
            {t(site.about.heading, locale)}
          </h2>
          <p className="mt-8 text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] leading-[1.4] font-medium tracking-[-0.02em] text-pretty">
            {first}
          </p>
          <div className="mt-6 flex max-w-[62ch] flex-col gap-4 text-[16px] leading-[1.7] text-fg-muted">
            {rest.map((p) => (
              <p key={p} className="text-pretty">
                {p}
              </p>
            ))}
          </div>
        </div>

        <aside aria-labelledby="about-credits" className="lg:col-span-6 lg:col-start-7">
          <span className="block aspect-square w-full max-w-[200px] overflow-hidden rounded-frame bg-overlay">
            <Image
              src={brand.avatar}
              alt={th("avatarAlt")}
              width={200}
              height={200}
              sizes="200px"
              className="size-full scale-[1.06] object-cover"
            />
          </span>
          <h3 id="about-credits" className="text-h3 mt-8">
            {ta("credits")}
          </h3>
          <dl className="mt-3">
            {rows.map((r) => (
              <div key={r.key} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 border-t border-border py-3">
                <dt className="text-micro pt-0.5 text-fg-muted">{r.label}</dt>
                <dd className="text-[15px] leading-snug text-pretty">{r.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
