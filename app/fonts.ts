import { JetBrains_Mono, Manrope } from "next/font/google";

// v2 "Katalog" (tasks/09-design-v2.md): Manrope + JetBrains Mono (taste-skill pairing "manrope").
// Self-hosted by next/font (no request to Google at runtime). latin-ext is required for Turkish
// (ğ ü ş ı ö ç İ Ğ Ş).
export const sans = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--ff-sans",
  display: "swap",
});

export const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--ff-mono",
  display: "swap",
});
