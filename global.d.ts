import type { routing } from "@/i18n/routing";
import type messages from "./messages/tr.json";

// Type-safe next-intl: message keys and locales are checked at compile time.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
