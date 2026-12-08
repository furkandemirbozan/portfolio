"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Chapter = {
  id: string;
  /** Always visible: index + linked title. */
  head: ReactNode;
  /** Opens one at a time when live; always open at rest. */
  body: ReactNode;
  visual: ReactNode;
};

/**
 * Moment "pinned-chapters" (taste deal; behaviour of the kit's moment, written for React so no
 * script moves React-owned DOM). Live only from 1024px on a screen ≥640px tall without reduced
 * motion: the section is two screens, its stage sticks for one screen of scroll, the step in hand
 * opens and the one frame on the right crossfades to that step's picture.
 * Server HTML = rest state (a row per step: text left, picture right; a phone stacks them), so
 * no JS / a script error / print all show every step and every picture.
 */
export function PinnedChapters({ heading, chapters }: { heading: ReactNode; chapters: Chapter[] }) {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wide = matchMedia("(min-width: 1024px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLive(wide.matches && !reduced.matches && innerHeight >= 640);
    sync();
    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(sync, 120);
    };
    addEventListener("resize", onResize);
    reduced.addEventListener("change", sync);
    wide.addEventListener("change", sync);
    return () => {
      removeEventListener("resize", onResize);
      reduced.removeEventListener("change", sync);
      wide.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!live) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = root.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      setActive(Math.min(chapters.length - 1, Math.floor(p * chapters.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [live, chapters.length]);

  return (
    <section
      ref={root}
      id="featured"
      aria-labelledby="featured-title"
      data-moment="pinned-chapters"
      className={cn("section", live && "is-live")}
      style={{ "--h": 2 } as React.CSSProperties}
    >
      <div
        className={cn("pc-stage wrap", live && "grid grid-cols-12 items-start gap-6")}
        data-edge-free={live ? "" : undefined}
      >
        <div className={cn(live && "col-span-5")}>
          {heading}
          <ol className={cn("mt-10 flex flex-col", live ? "gap-5" : "gap-0")}>
            {chapters.map((c, i) => {
              const on = live && i === active;
              return (
                <li
                  key={c.id}
                  className={cn(
                    "pc-step",
                    on && "is-on",
                    live
                      ? "border-l-2 pl-5"
                      : "grid gap-6 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-12 sm:gap-6",
                  )}
                >
                  <div className={cn(!live && "sm:col-span-6 lg:col-span-5")}>
                    <div className="pc-step-title">{c.head}</div>
                    <div className="pc-step-body" inert={live && !on ? true : undefined}>
                      <div>{c.body}</div>
                    </div>
                  </div>
                  {live ? null : <div className="sm:col-span-6 lg:col-span-6 lg:col-start-7">{c.visual}</div>}
                </li>
              );
            })}
          </ol>
        </div>
        {live ? (
          <div className="relative col-span-6 col-start-7 aspect-[16/10] max-h-[calc(100svh-176px)]">
            {chapters.map((c, i) => (
              <div
                key={c.id}
                aria-hidden={i !== active}
                className={cn("pc-visual absolute inset-0", i === active && "is-on z-[1]", i < active && "is-past")}
              >
                {c.visual}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
