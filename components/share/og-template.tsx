// Server-only Open Graph card renderer (T23) used by the home and project opengraph-image routes.
// v2 "Katalog" theme: cool-grey paper, cobalt accent (light theme values); Geist + Geist Mono read from the local
// `geist` package at build time (no remote fetch). Raw hex is allowed here: next/og cannot
// read CSS variables. Values mirror styles/tokens.css (dark theme).
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";
import { siteUrl } from "@/lib/seo";

export const ogSize = { width: 1200, height: 630 };

const c = {
  bg: "#eef0f3",
  surface: "#ffffff",
  border: "#d5d9e0",
  fg: "#0b0c0e",
  muted: "#4f5663",
  subtle: "#7b828e",
  accent: "#1f2de6",
  accentFg: "#ffffff",
  accentText: "#1f2de6",
};

const fontDir = join(process.cwd(), "node_modules", "geist", "dist", "fonts");
let fontsPromise: Promise<NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"]> | null = null;

function loadFonts() {
  fontsPromise ??= Promise.all([
    readFile(join(fontDir, "geist-sans", "Geist-Regular.ttf")),
    readFile(join(fontDir, "geist-sans", "Geist-SemiBold.ttf")),
    readFile(join(fontDir, "geist-mono", "GeistMono-Regular.ttf")),
  ]).then(([regular, semibold, mono]) => [
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ]);
  return fontsPromise;
}

function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:·—-]+$/, "")}…`;
}

const host = siteUrl.replace(/^https?:\/\//, "");

type OgCardProps = {
  /** Small line above the title (mono); pass it already upper-cased with toLocaleUpperCase(locale). */
  eyebrow: string;
  title: string;
  /** Supporting line under the title. */
  body: string;
  /** Path shown in the footer, e.g. "/en/projects/lotlist". */
  path: string;
  /** Footer right side (location, stack …). */
  meta: string;
  /** Optional data-driven tone dot next to the eyebrow (project accent). */
  tone?: string;
  /** Show the person line in the header (project cards). */
  byline?: boolean;
};

export async function renderOgCard({ eyebrow, title, body, path, meta, tone, byline }: OgCardProps) {
  const fonts = await loadFonts();
  const titleSize = title.length > 22 ? 76 : 96;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: c.bg,
          backgroundImage:
            "radial-gradient(80% 90% at 75% 0%, rgba(31,45,230,0.12), rgba(31,45,230,0) 70%)",
          color: c.fg,
          fontFamily: "Geist",
        }}
      >
        {/* Header: monogram + name */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: c.accent,
              color: c.accentFg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: -0.5,
            }}
          >
            {brand.monogram}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, fontWeight: 600, color: c.fg }}>
              {byline ? brand.personName : host}
            </div>
            <div style={{ fontSize: 18, color: c.subtle, fontFamily: "Geist Mono" }}>
              {byline ? brand.role : brand.role.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Main block */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "Geist Mono",
              fontSize: 22,
              letterSpacing: 2.5,
              color: c.accentText,
            }}
          >
            {tone ? (
              <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: tone }} />
            ) : null}
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: titleSize,
              fontWeight: 600,
              letterSpacing: -titleSize * 0.035,
              lineHeight: 1.02,
              color: c.fg,
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 24,
              maxWidth: 980,
              fontSize: 32,
              lineHeight: 1.35,
              color: c.muted,
            }}
          >
            {clip(body, 140)}
          </div>
        </div>

        {/* Footer: url + meta, cobalt rule */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", height: 4, width: 96, borderRadius: 2, backgroundColor: c.accent }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 40,
              fontFamily: "Geist Mono",
              fontSize: 20,
              color: c.subtle,
            }}
          >
            {/* URL never shrinks; the stack line yields (ellipsis) so long domains/paths can't
                collide with it (T33: sinema card footer overlap). */}
            <div style={{ display: "flex", flexShrink: 0 }}>{`${host}${path === "/" ? "" : path}`}</div>
            <div
              style={{
                display: "block",
                flexShrink: 1,
                minWidth: 0,
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                textAlign: "right",
              }}
            >
              {clip(meta, 60)}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
