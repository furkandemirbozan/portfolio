"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { setTicket, useTicket } from "@/components/admin/unlock";

/**
 * Header lock → private portal (NEXT_PUBLIC_PORTAL_URL).
 * Click (locked): a small popover asks e-posta + şifre. They are POSTed with fetch to the portal's
 * /api/login in JSON mode (credentials are checked there; nothing secret lives in this repo).
 * Correct → the popover closes and the lock animates open. Click (open): navigates to the portal
 * with the short-lived ticket it returned, which the portal swaps for its session cookie.
 */
const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL?.replace(/\/$/, "");

const messages: Record<string, string> = {
  wrong: "E-posta veya şifre yanlış.",
  locked: "Çok fazla deneme. 15 dakika sonra tekrar dene.",
  disabled: "Giriş şu an kapalı.",
  empty: "E-posta ve şifreyi gir.",
  origin: "Bu siteden giriş kabul edilmiyor.",
  network: "Bağlantı kurulamadı. Tekrar dene.",
};

const field =
  "h-10 w-full rounded-control border border-border-strong bg-surface px-3 text-[14px] text-fg outline-none transition-[border-color,box-shadow] duration-150 ease-hover focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30";

export function AccountSlot() {
  // Shared unlock state (also shows the owner-only product controls, components/admin/unlock.ts).
  const ticket = useTicket();
  // "login" = sign-in form, "relock" = "Kilitlemek ister misin?" confirm, null = closed.
  const [pop, setPop] = useState<"login" | "relock" | null>(null);
  const panel = pop !== null;
  const setPanel = (v: boolean) => setPop(v ? "login" : null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // Close the popover on outside click / Escape.
  useEffect(() => {
    if (!panel) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setPanel(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  if (!PORTAL_URL) return null;
  const open = Boolean(ticket);

  const onLock = () => {
    setError(null);
    // Open lock → ask to relock; closed lock → sign-in form.
    setPop((p) => (p ? null : ticket ? "relock" : "login"));
  };
  const goPortal = () => {
    if (ticket) window.location.href = `${PORTAL_URL}/api/login/ticket?t=${encodeURIComponent(ticket)}`;
  };
  const relock = () => {
    setPop(null);
    setTicket(null);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`${PORTAL_URL}/api/login`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      const data = (await res.json()) as { ok: boolean; ticket?: string; error?: string };
      if (data.ok && data.ticket) {
        setPanel(false);
        setTicket(data.ticket);
      } else {
        setError(messages[data.error ?? "wrong"] ?? messages.wrong);
      }
    } catch {
      setError(messages.network);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div ref={root} className="relative flex items-center gap-1">
      {open && (
        <button
          type="button"
          onClick={goPortal}
          className="lock-pop pressable inline-flex h-11 items-center gap-1.5 rounded-control px-2.5 text-[13px] font-medium text-accent-text hover:bg-overlay lg:h-9"
        >
          SuperApp
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      )}
      <button
        type="button"
        onClick={onLock}
        data-open={open || undefined}
        aria-expanded={open ? undefined : panel}
        aria-label={open ? "Kilitle" : "Giriş"}
        title={open ? "Kilitle" : undefined}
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

      {pop === "relock" && (
        <div
          role="dialog"
          aria-label="Kilitle"
          className="lock-pop absolute right-0 top-full z-50 mt-2 flex w-64 flex-col gap-3 rounded-card border border-border bg-surface p-4 shadow-pop"
        >
          <p className="text-[13px] font-medium text-fg">Kilitlemek ister misin?</p>
          <p className="text-[12px] text-fg-muted">Düzenleme araçları gizlenir; tekrar açmak için şifre gerekir.</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => setPop(null)} className="pressable h-9 flex-1 rounded-control border border-border-strong text-[13px] font-medium text-fg hover:bg-overlay">
              Vazgeç
            </button>
            <button type="button" onClick={relock} autoFocus className="pressable h-9 flex-1 rounded-control bg-accent text-[13px] font-medium text-accent-fg">
              Kilitle
            </button>
          </div>
        </div>
      )}

      {pop === "login" && (
        <form
          onSubmit={onSubmit}
          className="lock-pop absolute right-0 top-full z-50 mt-2 flex w-72 flex-col gap-2 rounded-card border border-border bg-surface p-4 shadow-pop"
        >
          <p className="text-[13px] font-medium text-fg">Özel alan</p>
          <input
            name="email"
            type="email"
            autoComplete="username"
            placeholder="E-posta"
            aria-label="E-posta"
            required
            autoFocus
            className={field}
          />
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Şifre"
            aria-label="Şifre"
            required
            className={field}
          />
          <p role="alert" className="min-h-4 text-[12px] text-neg-text">
            {error}
          </p>
          <button
            type="submit"
            disabled={busy}
            className="pressable h-10 rounded-control bg-accent text-[14px] font-medium text-accent-fg disabled:opacity-60"
          >
            {busy ? "Kontrol ediliyor…" : "Kilidi aç"}
          </button>
        </form>
      )}
    </div>
  );
}
