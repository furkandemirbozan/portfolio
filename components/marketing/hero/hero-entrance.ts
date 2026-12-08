/**
 * Hero A entrance (05 §7.3 timeline, choreograph roles). Pure CSS keyframes so it plays
 * before hydration and runs on the compositor.
 *
 * | Element          | Role    | Starts | Duration | Motion                              |
 * |------------------|---------|--------|----------|-------------------------------------|
 * | Name (h1, LCP)   | Lead    | 0ms    | 720ms    | translateY 18px → 0 ONLY (no opacity) |
 * | Avatar + eyebrow | Support | 0ms    | 560ms    | translateY 12px ONLY                |
 * | Headline+subline | Support | 110ms  | 560ms    | translateY 12px ONLY (mobile LCP block) |
 * | CTAs             | Support | 180ms  | 560ms    | translateY 12px ONLY                |
 * | Glow background  | Static  | —      | —        | —                                   |
 *
 * Ends at ~740ms (≤1s budget). Nothing on the first screen starts at opacity 0 (T33): on a
 * 390px screen the headline+subline block is the LCP element (T30 BLOCKER-1), and any fading
 * first-screen element can become the LCP candidate on some viewport — so every hero element
 * only moves; paint is never delayed. Reduced motion: no animation at all (nothing to fade).
 * Already seen this visit (html[data-hero-seen]) → no animation at all.
 * Curve = --ease-out token value (cubic-bezier(0.23, 1, 0.32, 1)), written literally so
 * this stylesheet does not depend on Tailwind emitting the theme variable.
 */
export const heroEntranceCss = `
@keyframes hero-lead { from { transform: translateY(18px); } }
@keyframes hero-shift { from { transform: translateY(12px); } }
.hero-lead { animation: hero-lead 720ms cubic-bezier(0.23, 1, 0.32, 1) both; }
.hero-shift { animation: hero-shift 560ms cubic-bezier(0.23, 1, 0.32, 1) both; animation-delay: var(--hero-delay, 0ms); }
@media (prefers-reduced-motion: reduce) {
  .hero-lead, .hero-shift { animation: none !important; }
}
html[data-hero-seen] .hero-lead,
html[data-hero-seen] .hero-shift { animation: none !important; }
`;
