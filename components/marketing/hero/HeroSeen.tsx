"use client";

import { useEffect } from "react";

const KEY = "hero-seen";

/**
 * Hero plays once per visit (05 §7.7 #11). After the entrance has had time to finish
 * (~1s budget), mark it seen: sessionStorage for reloads / locale switches (read by the
 * inline script in <Hero>), and <html data-hero-seen> for client-side navigations back home.
 * The attribute is set only after the timeline, so a running entrance is never cut.
 */
export function HeroSeen() {
  useEffect(() => {
    // Storage flag immediately (leaving before 1s must not replay it — T30 MINOR-5); the
    // attribute only after the timeline so the running entrance is never cut.
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage blocked: the hero simply replays on reload */
    }
    const id = window.setTimeout(() => {
      document.documentElement.setAttribute("data-hero-seen", "");
    }, 1000);
    return () => window.clearTimeout(id);
  }, []);
  return null;
}

/** Runs during HTML parse, before the hero paints. */
export const heroSeenScript = `try{if(sessionStorage.getItem("${KEY}"))document.documentElement.setAttribute("data-hero-seen","")}catch(e){}`;
