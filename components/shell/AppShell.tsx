import type { ReactNode } from "react";
import { AppFrame } from "./AppFrame";

/**
 * Future super-app shell for the `(app)` route group (/apps, /account …).
 * Today it is the same frame as marketing; denser variants come with the first app route.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return <AppFrame>{children}</AppFrame>;
}
