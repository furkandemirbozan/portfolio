"use client";

import { useSyncExternalStore } from "react";

/**
 * Owner "unlocked" state, shared by the header lock and every admin control.
 * Unlocking = the header lock's sign-in succeeded (portal checked the credentials and returned a
 * short-lived ticket). Kept in sessionStorage so it survives the full reloads after a save, and
 * expires with the ticket. Visitors never unlock → admin controls are never rendered for them
 * (server HTML has none either). Admin API calls are still gated by ADMIN_PASSWORD server-side.
 */
const KEY = "fd-portal-ticket";
const EVENT = "fd-unlock-change";

function read(): string | null {
  try {
    const t = sessionStorage.getItem(KEY);
    const exp = Number(t?.split(".")[0]);
    return t && exp * 1000 > Date.now() ? t : null;
  } catch {
    return null;
  }
}

export function setTicket(ticket: string | null) {
  try {
    if (ticket) sessionStorage.setItem(KEY, ticket);
    else sessionStorage.removeItem(KEY);
  } catch {
    /* storage unavailable: state just won't persist */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Current portal ticket (null = locked). Server render is always locked. */
export function useTicket(): string | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function useUnlocked(): boolean {
  return useTicket() !== null;
}

export const isUnlocked = () => read() !== null;
