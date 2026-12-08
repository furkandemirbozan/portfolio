import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/** Minimal footer placeholder — sections agent (T21) fills socials / links. */
export async function Footer() {
  const t = await getTranslations("footer");
  const year = await currentYear();
  return (
    <footer className="mt-16 border-t border-border py-8 text-[13px] text-fg-muted">
      <p>
        © <span className="num">{year}</span> {brand.personName}. {t("rights")}
      </p>
    </footer>
  );
}
