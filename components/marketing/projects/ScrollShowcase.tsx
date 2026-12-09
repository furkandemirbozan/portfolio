"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

/**
 * Scroll-scrubbed featured products (md+, motion allowed — fallback grid otherwise, see tokens.css
 * `.scrub-*`). Track + sticky stage: the tall track turns native scroll into progress 0→1, split into
 * one "act" per product. No scroll-jacking; only transform / opacity / clip-path are written, once
 * per frame (rAF), straight to the DOM.
 */
export type ShowcaseAct = {
  slug: string;
  title: string;
  category: string;
  pitch: string;
  stack: string[];
  cta: string;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (p: number) => 1 - (1 - p) ** 3;
const WIPE = 0.35; // share of an act spent wiping the next visual in

export function ScrollShowcase({ acts, visuals }: { acts: ShowcaseAct[]; visuals: ReactNode[] }) {
  const track = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = acts.length;

  useEffect(() => {
    let raf = 0;
    let last = -1;
    const frame = () => {
      raf = 0;
      const el = track.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stage = window.innerHeight - 56; // sticky top = h-14 header
      const total = rect.height - stage;
      const p = clamp((56 - rect.top) / Math.max(1, total));
      const scaled = p * n;

      layers.current.forEach((layer, i) => {
        if (!layer) return;
        // Act i's visual wipes up from the bottom just before its act starts (first stays open).
        const w = i === 0 ? 1 : easeOut(clamp((scaled - i + WIPE) / WIPE));
        layer.style.clipPath = `inset(${((1 - w) * 100).toFixed(2)}% 0 0 0)`;
        const local = clamp((scaled - i + WIPE) / (1 + WIPE));
        const inner = inners.current[i];
        if (inner) inner.style.transform = `translate3d(0, ${(-local * 5).toFixed(3)}%, 0) scale(${(1.06 - local * 0.04).toFixed(4)})`;
      });
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
      const idx = Math.min(n - 1, Math.floor(scaled + WIPE / 2));
      if (idx !== last) {
        last = idx;
        setActive(idx);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const total = el.offsetHeight - (window.innerHeight - 56);
    const top = window.scrollY + el.getBoundingClientRect().top - 56;
    window.scrollTo({ top: top + (total * (i + 0.02)) / n, behavior: "smooth" });
  };

  const act = acts[active];
  return (
    <div ref={track} className="scrub-track relative" style={{ height: `${n * 95 + 5}vh` }}>
      <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col justify-center py-6">
        <div className="grid flex-1 items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div className="flex min-w-0 flex-col">
            <div key={act.slug} className="scrub-copy">
              <p className="text-eyebrow mb-3 font-mono text-accent-text">
                {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {act.category}
              </p>
              <h3 className="text-[clamp(2rem,3.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-fg">
                {act.title}
              </h3>
              <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-fg-muted">{act.pitch}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {act.stack.slice(0, 6).map((s) => (
                  <li key={s} className="rounded-control border border-border px-2 py-1 font-mono text-[11px] text-fg-muted">
                    {s}
                  </li>
                ))}
              </ul>
              <Link
                href={`/projects/${act.slug}`}
                className="pressable mt-6 inline-flex h-10 items-center gap-1.5 rounded-control bg-accent px-4 text-[14px] font-medium text-accent-fg"
              >
                {act.cta}
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </div>

            <div role="tablist" aria-label={act.category} className="mt-8 grid grid-cols-2 gap-1.5">
              {acts.map((a, i) => (
                <button
                  key={a.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => goTo(i)}
                  className="pressable flex items-center justify-between rounded-control border border-border px-3 py-2 text-left text-[13px] text-fg-muted hover:bg-overlay hover:text-fg aria-selected:border-border-strong aria-selected:bg-overlay aria-selected:text-fg"
                >
                  <span className="truncate">{a.title}</span>
                  <span className="font-mono text-[11px] text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card border border-border bg-elevated">
            {visuals.map((v, i) => (
              <div
                key={acts[i].slug}
                ref={(el) => {
                  layers.current[i] = el;
                }}
                aria-hidden={i !== active}
                className="absolute inset-0 will-change-[clip-path]"
                style={{ zIndex: i + 1, clipPath: i === 0 ? undefined : "inset(100% 0 0 0)" }}
              >
                <div
                  ref={(el) => {
                    inners.current[i] = el;
                  }}
                  className="flex size-full items-center justify-center bg-elevated p-4 will-change-transform [&>*]:w-full"
                >
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 h-px w-full overflow-hidden bg-border">
          <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </div>
  );
}
