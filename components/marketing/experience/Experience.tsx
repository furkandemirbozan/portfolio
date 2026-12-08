import { getLocale, getTranslations } from "next-intl/server";
import { getExperience, getSite, t, type Locale } from "@/lib/content";
import type { TimelineItem } from "@/content/experience";
import { EmployerName } from "./EmployerName";

/** "2024-12" → "12/2024", "2023" → "2023" (data dates; no Date() needed). */
function fmt(d: string) {
  const [y, m] = d.split("-");
  return m ? `${m}/${y}` : y;
}

/**
 * "Deneyim" — a ledger: the dates in mono on the left, the role and the organisation, the points
 * on the right; education as a second, quieter ledger. Static. The current employer's name goes
 * through <EmployerName> (hidden key toggle; the alternate string is never in server output).
 */
export async function Experience() {
  const locale = (await getLocale()) as Locale;
  const te = await getTranslations("experience");
  const site = getSite();
  const { experience, education, labels } = getExperience();

  const range = (item: TimelineItem) => {
    const end = item.end ? fmt(item.end) : t(item.kind === "work" ? labels.present : labels.ongoing, locale);
    return te("dateRange", { start: fmt(item.start), end });
  };
  const badge = (item: TimelineItem) =>
    item.kind === "bootcamp"
      ? te("bootcamp")
      : item.end === null
        ? item.kind === "work"
          ? te("current")
          : null // the range already reads "– ongoing"
        : null;

  const rows = (items: TimelineItem[], quiet: boolean) => (
    <ol className="flex flex-col">
      {items.map((item) => {
        const points = t(item.points, locale);
        const label = badge(item);
        return (
          <li key={item.id} className="grid gap-x-6 gap-y-2 border-t border-border py-6 lg:grid-cols-12">
            <p className="text-micro num flex flex-wrap items-center gap-2 self-start pt-1.5 text-fg-muted lg:col-span-3">
              <span>{range(item)}</span>
              {label ? (
                <span className="rounded-chip bg-accent-soft px-1.5 py-0.5 text-accent-text">{label}</span>
              ) : null}
            </p>
            <div className="lg:col-span-4">
              <h4 className={quiet ? "text-[17px] font-semibold tracking-[-0.01em]" : "text-h3"}>{t(item.role, locale)}</h4>
              <p className="mt-0.5 text-[15px] text-fg-muted">
                {item.orgAltToggle ? <EmployerName name={item.org} /> : item.org}
                {item.location ? <span> · {t(item.location, locale)}</span> : null}
              </p>
            </div>
            {points.length > 0 ? (
              <ul className="flex flex-col gap-1.5 text-[15px] leading-relaxed text-fg-muted lg:col-span-5">
                {points.map((p) => (
                  <li key={p} className="relative pl-4 text-pretty">
                    <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2 bg-fg-subtle" />
                    {p}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ol>
  );

  return (
    <section id="experience" aria-labelledby="experience-title" className="section" style={{ "--h": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="g2-row1">
          <h2 id="experience-title" className="text-h2">
            {t(site.sections.experience, locale)}
          </h2>
          <h3 className="text-meta mt-10 mb-2 text-fg-muted">{te("work")}</h3>
          {rows(experience, false)}
        </div>
        <div className="g2-row2">
          <h3 className="text-meta mb-2 text-fg-muted">{t(site.sections.education, locale)}</h3>
          {rows(education, true)}
        </div>
      </div>
    </section>
  );
}
