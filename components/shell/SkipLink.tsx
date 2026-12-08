import { getTranslations } from "next-intl/server";

/** "Skip to content" — cobalt fill, visible on focus only. Target: <main id="main">. */
export async function SkipLink() {
  const t = await getTranslations("a11y");
  return (
    <a
      href="#main"
      className="fixed top-2 left-2 z-50 -translate-y-20 rounded-control bg-accent px-4 py-2 text-[13px] font-semibold text-accent-fg focus:translate-y-0"
    >
      {t("skipToContent")}
    </a>
  );
}
