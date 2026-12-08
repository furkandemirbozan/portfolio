import { Geist, Geist_Mono } from "next/font/google";

// 05b §2: Geist Sans + Geist Mono only (Instrument Serif dropped).
// latin-ext is required for Turkish (ğ ü ş ı ö ç İ Ğ Ş). Verified: tasks/06-build-log.md → T20 glyph test.
export const sans = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--ff-sans",
  display: "swap",
});

export const mono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--ff-mono",
  display: "swap",
});
