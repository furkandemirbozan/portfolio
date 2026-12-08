import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getExperience, getSite, t, type Locale } from "@/lib/content";
import type { TimelineItem } from "@/content/experience";
import { cn } from "@/lib/utils";
import { EmployerName } from "./EmployerName";

/** "2024-12" → "12/2024", "2023" → "2023" (data dates; no Date() needed). */
function fmt(d: string) {
  const [y, m] = d.split("-");
  return m ? `${m}/${y}` : y;
}

/**
 * "Deneyim": work and education as two separate timelines (05 §6 TimelineItem).
 * Static — the line is never drawn, items never enter one by one (05 §7.7 #5); only the
 * whole group reveals once.
 */
export async function Experience() {
  const locale = (await getLocale()) as Locale;
  const te = await getTranslations("experience");
  const site = getSite();
  const { experience, education, labels } = getExperience();

  const range = (item: TimelineItem) => {
    const end = item.end
      ? fmt(item.end)
      : t(item.kind === "work" ? labels.present : labels.ongoing, locale);
    return te("dateRange", { start: fmt(item.start), end });
  };

  return (
    <Section id="experience" title={t(site.sections.experience, locale)}>
      <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        <Timeline
          id="experience-work"
          heading={te("work")}
          icon={Briefcase}
          items={experience}
          range={range}
          locale={locale}
          badge={(item) => (item.end === null ? te("current") : null)}
        />
        <Timeline
          id="experience-education"
          heading={t(site.sections.education, locale)}
          icon={GraduationCap}
          items={education}
          range={range}
          locale={locale}
          badge={(item) =>
            item.kind === "bootcamp" ? te("bootcamp") : item.end === null ? t(labels.ongoing, locale) : null
          }
          compact
        />
      </Reveal>
    </Section>
  );
}

function Timeline({
  id,
  heading,
  icon: Icon,
  items,
  range,
  locale,
  badge,
  compact = false,
}: {
  id: string;
  heading: string;
  icon: LucideIcon;
  items: TimelineItem[];
  range: (item: TimelineItem) => string;
  locale: Locale;
  badge: (item: TimelineItem) => string | null;
  compact?: boolean;
}) {
  return (
    <div className={cn(compact && "lg:border-l lg:border-border lg:pl-12")}>
      <h3 id={id} className="text-eyebrow mb-5 flex items-center gap-2 text-fg-muted">
        <Icon aria-hidden className="size-3.5" />
        {heading}
      </h3>
      <ol aria-labelledby={id} className="relative">
        {items.map((item, i) => {
          const current = item.end === null;
          const label = badge(item);
          const points = t(item.points, locale);
          const last = i === items.length - 1;
          return (
            <li key={item.id} className="relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 sm:gap-x-4">
              {/* rail: 1px line + 7px dot (current work = lemon fill) */}
              <div aria-hidden className="relative flex justify-center">
                {!last ? <span className="absolute top-3 bottom-0 w-px bg-border" /> : null}
                <span
                  className={cn(
                    "relative mt-[7px] size-[9px] rounded-full",
                    current && item.kind === "work"
                      ? "bg-accent"
                      : "border border-border-strong bg-bg",
                  )}
                />
              </div>
              <div className={cn(last ? "pb-0" : compact ? "pb-7" : "pb-9")}>
                <p className="text-meta num flex flex-wrap items-center gap-x-2 gap-y-1 text-fg-muted">
                  <span>{range(item)}</span>
                  {item.location ? (
                    <>
                      <span aria-hidden>·</span>
                      <span>{t(item.location, locale)}</span>
                    </>
                  ) : null}
                  {label ? (
                    <span className="text-micro rounded-chip border border-border-strong px-1.5 py-0.5 tracking-normal text-fg-muted normal-case">
                      {label}
                    </span>
                  ) : null}
                </p>
                <h4 className="text-h3 mt-1.5">{t(item.role, locale)}</h4>
                <p className="mt-0.5 text-[14px] text-fg-muted">
                  {item.orgAltToggle ? <EmployerName name={item.org} /> : item.org}
                </p>
                {points.length > 0 ? (
                  <ul className="mt-3 flex flex-col gap-1.5 text-[14.5px] leading-relaxed text-fg-muted">
                    {points.map((p) => (
                      <li key={p} className="relative pl-4 text-pretty">
                        <span aria-hidden className="absolute top-[0.7em] left-0 size-1 rounded-full bg-fg-subtle" />
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
