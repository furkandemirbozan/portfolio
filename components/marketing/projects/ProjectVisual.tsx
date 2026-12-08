import Image from "next/image";
import { BrowserFrame } from "@/components/mockups/BrowserFrame";
import {
  AssistantScreen,
  ExpenseScreen,
  FdPortfoyScreen,
  MacBakimScreen,
  PipelineScreen,
  PortalScreen,
  SinemaTvScreen,
} from "@/components/mockups/screens";
import { projectTitle, type Locale, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { projectStrings } from "./strings";

/** Host shown in the browser chrome — only for projects with a public live link. */
function liveHost(project: Project): string | undefined {
  if (!project.links.live) return undefined;
  try {
    return new URL(project.links.live).host;
  } catch {
    return undefined;
  }
}

/** Brand-free mockup for projects without real screenshots (briefs: no real UI shots). */
function Mockup({ project, locale, compact }: { project: Project; locale: Locale; compact?: boolean }) {
  const accent = project.accent;
  switch (project.slug) {
    case "sinema":
      return <SinemaTvScreen accent={accent} compact={compact} />;
    case "shorts-factory":
      return <PipelineScreen accent={accent} locale={locale} compact={compact} />;
    case "kurumsal-portal":
      return <PortalScreen accent={accent} />;
    case "masraf-onay":
      return <ExpenseScreen accent={accent} locale={locale} />;
    case "mac-bakim":
      return <MacBakimScreen accent={accent} locale={locale} />;
    case "fd-portfoy":
      return <FdPortfoyScreen accent={accent} locale={locale} />;
    case "asistan-app":
      return <AssistantScreen accent={accent} locale={locale} />;
    default:
      return null;
  }
}

/**
 * Lead visual of a project: the first real image (framed) or an abstract mockup.
 * `hero` = detail page header, `thumb` = 16:10 card thumbnail (cropped, top-aligned).
 */
export function ProjectVisual({
  project,
  locale,
  variant = "hero",
  priority = false,
  imageIndex = 0,
  className,
}: {
  project: Project;
  locale: Locale;
  variant?: "hero" | "thumb";
  priority?: boolean;
  /** Which real image leads (the home hero already shows Lotlist's first one). */
  imageIndex?: number;
  className?: string;
}) {
  const img = project.images[imageIndex] ?? project.images[0];
  const thumb = variant === "thumb";

  if (img) {
    const src = (imageIndex === 0 ? img.lead : undefined) ?? { src: img.src, width: img.width ?? 1200, height: img.height ?? 800 };
    const picture = (
      <Image
        src={src.src}
        alt={img.alt[locale]}
        width={src.width}
        height={src.height}
        priority={priority}
        sizes={thumb ? "(min-width: 1280px) 480px, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 960px, 100vw"}
        className="zoom size-full object-cover object-top"
      />
    );
    const host = liveHost(project);
    if (host) {
      return (
        <BrowserFrame url={host} className={className}>
          <div className={cn("zoom-frame", thumb ? "aspect-[16/10]" : "aspect-[16/10] sm:aspect-[16/9]")}>{picture}</div>
        </BrowserFrame>
      );
    }
    return (
      <div className={cn("zoom-frame overflow-hidden rounded-frame border border-border bg-elevated", className)}>
        <div className={thumb ? "aspect-[16/10]" : "aspect-[16/10] sm:aspect-[16/9]"}>{picture}</div>
      </div>
    );
  }

  // Fake data must not be read as content (T33, ux m15): the drawing is hidden from AT and the
  // wrapper carries one short label. (Card thumbnails are already aria-hidden by the card.)
  return (
    <div
      role="img"
      aria-label={`${projectStrings[locale].mockupLabel}: ${projectTitle(project, locale)}`}
      className={cn("relative", className)}
    >
      <div aria-hidden>
        <Mockup project={project} locale={locale} compact={thumb} />
      </div>
      {/* Visible "Illustrative interface" tag on the frame's corner (no caption under pictures). */}
      <span
        aria-hidden
        className={cn(
          "mock-tag text-micro rounded-chip border border-border bg-elevated px-2 py-1 text-fg-muted",
          // A 96px phone thumbnail would be all label; the tag shows from 640px and on the detail page.
          thumb && "max-sm:hidden",
        )}
      >
        {projectStrings[locale].mockupLabel}
      </span>
    </div>
  );
}
