"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useKeySequence } from "./useKeySequence";

// Hidden toggle (owner request; see tasks/06-build-log.md "Gizli özellik").
// Space ×7 then T swaps the employer's display name; the same combo swaps it back.
// No UI, no hint, no logging, no animation. State lives in sessionStorage (per tab).
// The alternate string is never a prop (it would be serialized into the RSC payload): it is
// fetched with import("./org-alt") only when the toggle is on.
const STORAGE_KEY = "fd:org-alt";
const EVENT = "fd:org-alt";
const SEQUENCE = [" ", " ", " ", " ", " ", " ", " ", "t"] as const;

function read(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

function toggle() {
  try {
    if (read()) window.sessionStorage.removeItem(STORAGE_KEY);
    else window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Employer name; server HTML always shows `name`. */
export function EmployerName({ name }: { name: string }) {
  const showAlt = useSyncExternalStore(subscribe, read, () => false);
  const [alt, setAlt] = useState<string | null>(null);
  useKeySequence(SEQUENCE, toggle);

  useEffect(() => {
    if (!showAlt || alt !== null) return;
    let live = true;
    import("./org-alt").then((m) => {
      if (live) setAlt(m.orgAlt);
    });
    return () => {
      live = false;
    };
  }, [showAlt, alt]);

  return <>{showAlt && alt !== null ? alt : name}</>;
}
