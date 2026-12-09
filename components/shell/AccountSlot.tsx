"use client";

import { useState } from "react";

/**
 * Header lock → private portal (NEXT_PUBLIC_PORTAL_URL).
 * 1st click: the lock opens with a short shackle animation. 2nd click: navigates to the portal.
 * The portal does all auth (its own session / sign-in); nothing private lives here.
 */
const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL;

export function AccountSlot() {
  const [open, setOpen] = useState(false);
  if (!PORTAL_URL) return null;

  return (
    <button
      type="button"
      onClick={() => (open ? window.location.assign(PORTAL_URL) : setOpen(true))}
      data-open={open || undefined}
      aria-label={open ? "Özel alana gir" : "Kilidi aç"}
      title={open ? "Özel alana gir" : undefined}
      className="lock-btn pressable inline-flex size-11 items-center justify-center rounded-control text-fg-muted hover:bg-overlay hover:text-fg data-[open]:text-accent-text lg:size-9"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4 overflow-visible"
      >
        <path className="lock-shackle" d="M7 11V7a5 5 0 0 1 10 0v4" />
        <rect className="lock-body" x="3" y="11" width="18" height="11" rx="2" />
      </svg>
    </button>
  );
}
