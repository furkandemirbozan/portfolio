"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

/**
 * Client-side providers.
 * - Theme (v2): follows the OS until the visitor picks one (light when the OS says nothing); `data-theme` on <html>; next-themes injects a
 *   blocking script → no flash. Transitions are disabled during the switch (05 §7.7 #3).
 * - Motion (`motion` package) is NOT loaded here: nothing on the site uses it today (T33,
 *   motion MINOR-3). The first Motion island (FilterBar/Lightbox) wraps itself in
 *   <MotionConfig reducedMotion="user" transition={spring.ui}> (lib/motion.ts).
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="system"
      themes={["dark", "light"]}
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
