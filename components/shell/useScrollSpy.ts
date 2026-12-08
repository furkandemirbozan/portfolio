"use client";

import { useSyncExternalStore } from "react";

/**
 * Scroll-spy for the home page's anchor nav items (T21). One shared IntersectionObserver
 * watches every `main section[id]`; the "current" section is the one crossing a thin band
 * just above the middle of the viewport. Nav items only change colour — never animated
 * (05 §7.7 #2).
 */
let current: string | null = null;
const listeners = new Set<() => void>();
let observer: IntersectionObserver | null = null;
let mutation: MutationObserver | null = null;

function emit(id: string | null) {
  if (id === current) return;
  current = id;
  listeners.forEach((l) => l());
}

function observeSections() {
  if (!observer) return;
  observer.disconnect();
  document.querySelectorAll<HTMLElement>("main section[id], footer[id]").forEach((el) => observer!.observe(el));
}

function start() {
  if (typeof IntersectionObserver === "undefined") return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) emit(e.target.id);
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  observeSections();
  // Sections are re-created on client navigation (home → detail → home): re-observe.
  mutation = new MutationObserver(observeSections);
  const main = document.getElementById("main");
  if (main) mutation.observe(main, { childList: true });
}

function stop() {
  observer?.disconnect();
  mutation?.disconnect();
  observer = null;
  mutation = null;
  current = null;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (listeners.size === 1) start();
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0) stop();
  };
}

/** Id of the home section currently in view (null on the server / before the first hit). */
export function useActiveSection(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}

/** Which nav anchor a section belongs to (featured products live under "Projects"). */
export const sectionToAnchor: Record<string, string> = {
  hero: "",
  featured: "projects",
};
