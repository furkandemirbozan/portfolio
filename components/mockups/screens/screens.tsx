import type { ReactNode } from "react";
import { Bar, Canvas, tint } from "../Canvas";
import { BrowserFrame } from "../BrowserFrame";
import { MacWindow } from "../MacWindow";
import { PhoneFrame } from "../PhoneFrame";
import { TvFrame } from "../TvFrame";

/**
 * Abstract, brand-free product mockups (T22). Fake placeholder data only: no real names,
 * logos, internal system names, posters or screenshots (briefs → "Görsel" / "Gizlilik").
 * Everything is sized in `em` inside <Canvas>, so a mockup scales like an image.
 * Static by design (05 §7.7): no animation.
 */

type ScreenProps = { accent: string; className?: string };

function Panel({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`rounded-[0.6em] border border-border bg-surface p-[0.9em] ${className ?? ""}`}>{children}</div>
  );
}

// ─────────────────────────────── Sinema (TV) ───────────────────────────────

const shelfTones = [18, 32, 12, 26, 40, 16, 22];

/** 10-foot home screen on a living-room TV: hero row + poster shelves (neutral blocks). */
export function SinemaTvScreen({ accent, className, compact = false }: ScreenProps & { compact?: boolean }) {
  return (
    <TvFrame stand remoteHint={!compact} className={className}>
      <Canvas units={64} className="absolute inset-0">
        <div className="flex h-full flex-col gap-[1.2em] p-[2em]" style={{ aspectRatio: "16 / 9" }}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-[0.5em] text-[1.1em] font-semibold tracking-tight text-fg">
              <span className="size-[0.7em] rounded-full" style={{ backgroundColor: accent }} />
              Sinema
            </span>
            <span className="flex gap-[0.6em]">
              <Bar w="4em" className="h-[0.6em]" />
              <Bar w="3em" className="h-[0.6em]" />
              <Bar w="3.5em" className="h-[0.6em]" />
            </span>
          </div>
          <div
            className="relative flex h-[11em] items-end rounded-[0.6em] p-[1.4em]"
            style={{ background: `linear-gradient(100deg, ${tint(accent, 38, "var(--elevated)")}, var(--surface) 70%)` }}
          >
            <div className="flex w-[40%] flex-col gap-[0.6em]">
              <Bar w="70%" className="h-[1em] bg-fg/70" />
              <Bar w="95%" />
              <Bar w="80%" />
              <span
                className="mt-[0.4em] inline-flex h-[1.8em] w-[7em] items-center justify-center rounded-[0.4em] text-[0.8em] font-semibold"
                style={{ backgroundColor: accent, color: "var(--accent-fg)" }}
              >
                ▶
              </span>
            </div>
          </div>
          {[0, 1].map((row) => (
            <div key={row} className="flex flex-col gap-[0.6em]">
              <Bar w={row ? "6em" : "8em"} className="h-[0.6em] bg-fg/40" />
              <div className="flex gap-[0.8em]">
                {shelfTones.map((t, i) => (
                  <span
                    key={i}
                    className={`aspect-[2/3] flex-1 rounded-[0.4em] ${row === 0 && i === 0 ? "ring-[0.18em] ring-fg" : ""}`}
                    style={{ background: `linear-gradient(160deg, ${tint(accent, t + row * 6, "var(--overlay)")}, var(--elevated))` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Canvas>
    </TvFrame>
  );
}

// ─────────────────────────── Shorts Factory (pipeline) ───────────────────────────

const stations = {
  tr: ["Konu", "Senaryo", "Denetim", "Sahne", "Ses", "Görsel", "Altyazı", "Render", "Yedek", "Paylaşım"],
  en: ["Topic", "Script", "Check", "Scenes", "Voice", "Images", "Captions", "Render", "Backup", "Publish"],
};

/** Ten-station pipeline strip + a vertical video in a phone frame. */
export function PipelineScreen({
  accent,
  className,
  locale,
  compact = false,
}: ScreenProps & { locale: "tr" | "en"; compact?: boolean }) {
  const names = stations[locale];
  return (
    <div className={`card card-noise overflow-hidden ${compact ? "p-3" : "p-4 sm:p-6"} ${className ?? ""}`}>
      <div className={compact ? "" : "grid items-center gap-6 md:grid-cols-[1fr_auto]"}>
        <Canvas units={44}>
          <ol className="grid grid-cols-5 gap-[0.8em]">
            {names.map((n, i) => {
              const done = i < 7;
              const active = i === 7;
              return (
                <li
                  key={n}
                  className="relative flex flex-col gap-[0.5em] rounded-[0.6em] border bg-elevated p-[0.8em]"
                  style={{ borderColor: active ? accent : "var(--border)" }}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-[0.75em] text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className="size-[0.6em] rounded-full"
                      style={{ backgroundColor: done ? "var(--pos)" : active ? accent : "var(--border-strong)" }}
                    />
                  </span>
                  <span className="truncate text-[0.95em] font-medium text-fg">{n}</span>
                  <span className="h-[0.3em] overflow-hidden rounded-full bg-overlay">
                    <span
                      className="block h-full rounded-full"
                      style={{ width: done ? "100%" : active ? "55%" : "0%", backgroundColor: done ? "var(--pos)" : accent }}
                    />
                  </span>
                </li>
              );
            })}
          </ol>
          <div className={`mt-[1em] flex-wrap gap-[0.6em] font-mono text-[0.75em] text-fg-muted ${compact ? "hidden" : "flex"}`}>
            <span className="rounded-full border border-border px-[0.8em] py-[0.2em]">LLM → fallback → local</span>
            <span className="rounded-full border border-border px-[0.8em] py-[0.2em]">deferred · cached</span>
            <span className="rounded-full border border-border px-[0.8em] py-[0.2em]">1080×1920</span>
          </div>
        </Canvas>
        {compact ? null : (
        <PhoneFrame className="mx-auto w-[9.5rem] sm:w-[11rem]">
          <div
            className="flex h-full flex-col justify-end gap-2 p-3"
            style={{ background: `linear-gradient(180deg, ${tint(accent, 30, "var(--overlay)")}, var(--bg) 85%)` }}
          >
            <span className="mx-auto rounded-md bg-black/70 px-2 py-1 text-center text-[11px] leading-tight font-semibold text-white">
              {locale === "tr" ? "Hikâyenin en kritik anı…" : "The story’s key moment…"}
            </span>
            <span className="h-1 overflow-hidden rounded-full bg-white/20">
              <span className="block h-full w-2/5 rounded-full" style={{ backgroundColor: accent }} />
            </span>
          </div>
        </PhoneFrame>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────── Kurumsal portal (browser) ───────────────────────────

/** Brand-free employee portal: news, announcements, events, directory. */
export function PortalScreen({ accent, className }: ScreenProps) {
  return (
    <BrowserFrame className={className}>
      <Canvas units={60}>
        <div className="flex h-[30em]">
          <aside className="flex w-[11em] flex-col gap-[0.9em] border-r border-border bg-elevated p-[1.2em]">
            <span className="mb-[0.6em] size-[2em] rounded-[0.5em]" style={{ backgroundColor: tint(accent, 70, "var(--overlay)") }} />
            {[70, 55, 80, 60, 50, 65].map((w, i) => (
              <span key={i} className="flex items-center gap-[0.6em]">
                <span className="size-[0.9em] rounded-[0.25em]" style={{ backgroundColor: i === 0 ? accent : "var(--border-strong)" }} />
                <Bar w={`${w}%`} />
              </span>
            ))}
          </aside>
          <div className="grid flex-1 grid-cols-3 grid-rows-[auto_1fr] gap-[1em] p-[1.4em]">
            <div
              className="col-span-2 flex h-[10em] flex-col justify-end gap-[0.5em] rounded-[0.6em] p-[1.2em]"
              style={{ background: `linear-gradient(135deg, ${tint(accent, 45, "var(--overlay)")}, var(--surface))` }}
            >
              <Bar w="55%" className="h-[0.8em] bg-fg/60" />
              <Bar w="75%" />
            </div>
            <Panel className="flex flex-col gap-[0.7em]">
              <Bar w="50%" className="bg-fg/50" />
              {[0, 1, 2].map((i) => (
                <span key={i} className="flex items-center gap-[0.6em]">
                  <span className="flex size-[2em] shrink-0 flex-col items-center justify-center rounded-[0.4em] bg-overlay font-mono text-[0.7em] text-fg-muted">
                    {12 + i * 3}
                  </span>
                  <Bar w="70%" />
                </span>
              ))}
            </Panel>
            {[0, 1].map((col) => (
              <Panel key={col} className="flex flex-col gap-[0.7em]">
                <Bar w="45%" className="bg-fg/50" />
                {[85, 65, 75, 55].map((w, i) => (
                  <Bar key={i} w={`${w}%`} />
                ))}
              </Panel>
            ))}
            <Panel className="flex flex-col gap-[0.7em]">
              <Bar w="55%" className="bg-fg/50" />
              {[0, 1, 2].map((i) => (
                <span key={i} className="flex items-center gap-[0.6em]">
                  <span className="size-[1.6em] shrink-0 rounded-full bg-overlay" />
                  <span className="flex flex-1 flex-col gap-[0.3em]">
                    <Bar w="70%" />
                    <Bar w="45%" className="bg-fg-subtle/20" />
                  </span>
                </span>
              ))}
            </Panel>
          </div>
        </div>
      </Canvas>
    </BrowserFrame>
  );
}

// ─────────────────────────── Masraf onay (receipt → form) ───────────────────────────

const expenseCopy = {
  tr: { reading: "AI okuyor…", merchant: "Örnek Market A.Ş.", total: "₺550,00", vat: "KDV %10", conf: "Güven: yüksek", started: "Onay akışı başlatıldı" },
  en: { reading: "AI reading…", merchant: "Sample Market Ltd.", total: "₺550.00", vat: "VAT 10%", conf: "Confidence: high", started: "Approval flow started" },
};

/** Receipt photo → AI badge → pre-filled form → "approval started" toast. Fake data. */
export function ExpenseScreen({ accent, className, locale }: ScreenProps & { locale: "tr" | "en" }) {
  const c = expenseCopy[locale];
  return (
    <div className={`card card-noise overflow-hidden p-4 sm:p-6 ${className ?? ""}`}>
      <Canvas units={46}>
        <div className="grid grid-cols-[12em_auto_1fr] items-center gap-[1.4em]">
          <div className="relative rotate-[-3deg] rounded-[0.3em] bg-white p-[1em] shadow-pop">
            <div className="flex flex-col gap-[0.45em]">
              <span className="mx-auto block h-[0.5em] w-[60%] rounded-full bg-neutral-800/70" />
              <span className="mx-auto mb-[0.4em] block h-[0.35em] w-[40%] rounded-full bg-neutral-400" />
              {[80, 65, 72, 50, 68].map((w, i) => (
                <span key={i} className="flex justify-between">
                  <span className="block h-[0.35em] rounded-full bg-neutral-400" style={{ width: `${w - 25}%` }} />
                  <span className="block h-[0.35em] w-[18%] rounded-full bg-neutral-500" />
                </span>
              ))}
              <span className="mt-[0.4em] border-t border-dashed border-neutral-400 pt-[0.5em] text-right font-mono text-[0.8em] font-semibold text-neutral-800">
                {c.total}
              </span>
            </div>
          </div>
          <span
            className="rounded-full px-[0.9em] py-[0.3em] font-mono text-[0.75em] font-medium whitespace-nowrap"
            style={{ backgroundColor: tint(accent, 22), color: "var(--fg)", border: `1px solid ${tint(accent, 50)}` }}
          >
            {c.reading} →
          </span>
          <div className="flex flex-col gap-[0.8em]">
            <Panel className="flex flex-col gap-[0.7em] bg-elevated">
              {[c.merchant, c.total, c.vat].map((v) => (
                <span key={v} className="flex flex-col gap-[0.25em]">
                  <Bar w="30%" className="h-[0.35em] bg-fg-subtle/30" />
                  <span className="rounded-[0.35em] border border-border bg-surface px-[0.6em] py-[0.3em] text-[0.85em] text-fg">{v}</span>
                </span>
              ))}
              <span className="inline-flex w-fit items-center gap-[0.4em] rounded-full bg-pos/15 px-[0.7em] py-[0.15em] text-[0.75em] text-pos-text">
                <span className="size-[0.5em] rounded-full bg-pos" /> {c.conf}
              </span>
            </Panel>
            <span className="inline-flex items-center gap-[0.5em] self-end rounded-[0.5em] border border-border-strong bg-surface px-[0.9em] py-[0.5em] text-[0.8em] text-fg shadow-pop">
              <span className="text-pos-text">✓</span> {c.started}
            </span>
          </div>
        </div>
      </Canvas>
    </div>
  );
}

// ─────────────────────────── Mac Bakım (macOS window) ───────────────────────────

const rings = [
  { r: 30, parts: [40, 25, 20, 15] },
  { r: 42, parts: [18, 22, 12, 16, 10, 12, 10] },
];

/** Memory pressure, a sunburst disk map and a labelled cleanup list. No real paths. */
export function MacBakimScreen({ accent, className, locale }: ScreenProps & { locale: "tr" | "en" }) {
  const labels =
    locale === "tr" ? ["Güvenli", "Gözden geçir", "Dikkat"] : ["Safe", "Review", "Careful"];
  const tones = ["var(--pos)", "var(--warn)", "var(--neg)"];
  // Label text uses the readable text tones (T33: light-theme 4.37 / 3.65 contrast); border keeps the fill tone.
  const toneText = ["var(--pos-text)", "color-mix(in oklab, var(--warn) 72%, var(--fg))", "var(--neg-text)"];
  return (
    <MacWindow title="Mac Bakım" className={className}>
      <Canvas units={56}>
        <div className="grid grid-cols-[1fr_1.1fr] gap-[1.2em] p-[1.4em]">
          <div className="flex flex-col gap-[1em]">
            <Panel className="flex flex-col gap-[0.6em]">
              <Bar w="40%" className="bg-fg/50" />
              <div className="flex h-[4.5em] items-end gap-[0.3em]">
                {[30, 42, 38, 55, 48, 62, 58, 45, 40, 52, 66, 60, 48, 44].map((h, i) => (
                  <span key={i} className="flex-1 rounded-t-[0.2em]" style={{ height: `${h}%`, backgroundColor: tint(accent, 75) }} />
                ))}
              </div>
            </Panel>
            <Panel className="flex flex-col gap-[0.7em]">
              {labels.map((l, i) => (
                <span key={l} className="flex items-center gap-[0.6em]">
                  <span className="rounded-full px-[0.6em] py-[0.1em] text-[0.7em] font-medium" style={{ color: toneText[i], border: `1px solid ${tones[i]}` }}>
                    {l}
                  </span>
                  <Bar w="45%" />
                  <span className="ml-auto font-mono text-[0.7em] text-fg-muted">{[2.4, 8.1, 14.6][i]} GB</span>
                </span>
              ))}
            </Panel>
          </div>
          <Panel className="flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-[85%]" aria-hidden>
              <circle cx="50" cy="50" r="16" fill="var(--overlay)" />
              {rings.map(({ r, parts }, ri) => {
                const c = 2 * Math.PI * r;
                let offset = 0;
                return parts.map((p, i) => {
                  const len = (p / 100) * c;
                  const el = (
                    <circle
                      key={`${ri}-${i}`}
                      cx="50"
                      cy="50"
                      r={r}
                      fill="none"
                      strokeWidth={ri === 0 ? 11 : 9}
                      stroke={i % 2 ? tint(accent, 45, "var(--overlay)") : tint(accent, 85, "var(--overlay)")}
                      strokeDasharray={`${Math.max(len - 1, 0)} ${c}`}
                      strokeDashoffset={-offset}
                      transform="rotate(-90 50 50)"
                    />
                  );
                  offset += len;
                  return el;
                });
              })}
            </svg>
          </Panel>
        </div>
      </Canvas>
    </MacWindow>
  );
}

// ─────────────────────────── Asistan (chat with citations) ───────────────────────────

const assistantCopy = {
  tr: { q: "Bu durumda hangi maddeler geçerli?", source: "Kaynak madde", note: "Hukuki tavsiye değildir." },
  en: { q: "Which articles apply here?", source: "Source article", note: "Not legal advice." },
};

/** Streaming answer with citation badges and a disclaimer line. Abstract text bars. */
export function AssistantScreen({ accent, className, locale }: ScreenProps & { locale: "tr" | "en" }) {
  const c = assistantCopy[locale];
  return (
    <BrowserFrame className={className}>
      <Canvas units={52}>
        <div className="flex flex-col gap-[1.1em] p-[1.6em]">
          <span className="self-end rounded-[0.8em] rounded-br-[0.2em] bg-overlay px-[1em] py-[0.6em] text-[0.9em] text-fg">{c.q}</span>
          <div className="flex gap-[0.8em]">
            <span className="size-[2em] shrink-0 rounded-full" style={{ backgroundColor: tint(accent, 70, "var(--overlay)") }} />
            <div className="flex flex-1 flex-col gap-[0.55em] rounded-[0.8em] rounded-tl-[0.2em] border border-border bg-elevated p-[1em]">
              {[95, 88, 92, 60].map((w, i) => (
                <Bar key={i} w={`${w}%`} />
              ))}
              <div className="mt-[0.4em] flex flex-wrap gap-[0.5em]">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className="rounded-full px-[0.7em] py-[0.15em] font-mono text-[0.7em]"
                    style={{ backgroundColor: tint(accent, 18), border: `1px solid ${tint(accent, 45)}`, color: "var(--fg)" }}
                  >
                    {c.source} {n}
                  </span>
                ))}
              </div>
              <span className="mt-[0.3em] text-[0.7em] text-fg-muted italic">{c.note}</span>
            </div>
          </div>
          <span className="flex h-[2.4em] items-center rounded-[0.6em] border border-border bg-surface px-[1em]">
            <Bar w="35%" className="bg-fg-subtle/20" />
          </span>
        </div>
      </Canvas>
    </BrowserFrame>
  );
}

// ─────────────────────────── FD Portföy (holdings + allocation) ───────────────────────────

// Obviously fake, round numbers — not real prices or a real portfolio (T41).
const fdCopy = {
  tr: {
    ticker: [
      ["BIST 100", "10.000", "+1,00%"],
      ["USD/TRY", "40,00", "+0,10%"],
      ["Gram Altın", "4.000", "-0,50%"],
      ["BTC", "100.000", "+2,00%"],
      ["Gram Gümüş", "50,00", "+0,20%"],
    ],
    kpis: [
      ["Toplam değer", "₺100.000"],
      ["Günlük K/Z", "+₺1.000"],
      ["Toplam K/Z", "+₺10.000"],
    ],
    head: ["Varlık", "Adet", "Değer", "K/Z"],
    rows: [
      ["BIST Hisse A", "100", "₺40.000", "+%10"],
      ["ABD Hisse B", "10", "₺25.000", "+%5"],
      ["Kripto C", "0,1", "₺20.000", "-%2"],
      ["Gram Altın", "4", "₺15.000", "+%8"],
    ],
    alloc: "Dağılım",
  },
  en: {
    ticker: [
      ["BIST 100", "10,000", "+1.00%"],
      ["USD/TRY", "40.00", "+0.10%"],
      ["Gold (g)", "4,000", "-0.50%"],
      ["BTC", "100,000", "+2.00%"],
      ["Silver (g)", "50.00", "+0.20%"],
    ],
    kpis: [
      ["Total value", "₺100,000"],
      ["Daily P&L", "+₺1,000"],
      ["Total P&L", "+₺10,000"],
    ],
    head: ["Asset", "Qty", "Value", "P&L"],
    rows: [
      ["BIST Stock A", "100", "₺40,000", "+10%"],
      ["US Stock B", "10", "₺25,000", "+5%"],
      ["Crypto C", "0.1", "₺20,000", "-2%"],
      ["Gold (g)", "4", "₺15,000", "+8%"],
    ],
    alloc: "Allocation",
  },
};

const fdAlloc = [40, 25, 20, 15];
// Cumulative start of each slice (percent), precomputed so render stays pure.
const fdStarts = fdAlloc.map((_, i) => fdAlloc.slice(0, i).reduce((a, b) => a + b, 0));

/** Compact portfolio screen: ticker strip, KPI row, holdings table, allocation ring. Fake data. */
export function FdPortfoyScreen({ accent, className, locale }: ScreenProps & { locale: "tr" | "en" }) {
  const c = fdCopy[locale];
  const toneOf = (v: string) => (v.startsWith("-") ? "var(--neg-text)" : "var(--pos-text)");
  const r = 36;
  const circ = 2 * Math.PI * r;
  return (
    <BrowserFrame className={className}>
      <Canvas units={60}>
        <div className="flex items-center gap-[1.6em] overflow-hidden border-b border-border bg-elevated px-[1.4em] py-[0.7em] font-mono text-[0.75em] whitespace-nowrap">
          {c.ticker.map(([k, v, d]) => (
            <span key={k} className="flex items-center gap-[0.5em]">
              <span className="text-fg-muted">{k}</span>
              <span className="text-fg">{v}</span>
              <span style={{ color: toneOf(d) }}>{d}</span>
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-[1em] p-[1.4em]">
          <div className="grid grid-cols-3 gap-[1em]">
            {c.kpis.map(([k, v], i) => (
              <Panel key={k} className="flex flex-col gap-[0.35em]">
                <span className="text-[0.75em] text-fg-muted">{k}</span>
                <span className="font-mono text-[1.25em] font-semibold tracking-tight" style={{ color: i === 0 ? "var(--fg)" : "var(--pos-text)" }}>
                  {v}
                </span>
              </Panel>
            ))}
          </div>
          <div className="grid grid-cols-[1.7fr_1fr] gap-[1em]">
            <Panel className="flex flex-col p-0">
              <div className="grid grid-cols-[2fr_0.8fr_1.3fr_0.9fr] gap-[0.6em] border-b border-border px-[1em] py-[0.6em] text-[0.7em] text-fg-muted uppercase">
                {c.head.map((h, i) => (
                  <span key={h} className={i ? "text-right" : undefined}>
                    {h}
                  </span>
                ))}
              </div>
              {c.rows.map(([name, qty, val, pl], i) => (
                <div
                  key={name}
                  className="grid grid-cols-[2fr_0.8fr_1.3fr_0.9fr] items-center gap-[0.6em] border-b border-border px-[1em] py-[0.65em] text-[0.8em] last:border-b-0"
                >
                  <span className="flex items-center gap-[0.5em] text-fg">
                    <span className="size-[0.6em] shrink-0 rounded-full" style={{ backgroundColor: tint(accent, 100 - i * 22, "var(--overlay)") }} />
                    {name}
                  </span>
                  <span className="text-right font-mono text-fg-muted">{qty}</span>
                  <span className="text-right font-mono text-fg">{val}</span>
                  <span className="text-right font-mono" style={{ color: toneOf(pl) }}>
                    {pl}
                  </span>
                </div>
              ))}
            </Panel>
            <Panel className="flex flex-col gap-[0.6em]">
              <span className="text-[0.75em] text-fg-muted">{c.alloc}</span>
              <svg viewBox="0 0 100 100" className="m-auto w-[64%]" aria-hidden>
                <circle cx="50" cy="50" r={r} fill="none" stroke="var(--overlay)" strokeWidth="14" />
                {fdAlloc.map((p, i) => {
                  const len = (p / 100) * circ;
                  return (
                    <circle
                      key={i}
                      cx="50"
                      cy="50"
                      r={r}
                      fill="none"
                      strokeWidth="14"
                      stroke={tint(accent, 100 - i * 22, "var(--overlay)")}
                      strokeDasharray={`${Math.max(len - 1.5, 0)} ${circ}`}
                      strokeDashoffset={-(fdStarts[i] / 100) * circ}
                      transform="rotate(-90 50 50)"
                    />
                  );
                })}
                <text x="50" y="54" textAnchor="middle" className="fill-fg font-mono" style={{ fontSize: 11 }}>
                  {locale === "tr" ? `%${fdAlloc[0]}` : `${fdAlloc[0]}%`}
                </text>
              </svg>
            </Panel>
          </div>
        </div>
      </Canvas>
    </BrowserFrame>
  );
}
