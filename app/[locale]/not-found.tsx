import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <main className="grid min-h-svh place-items-center">
      <Container className="flex flex-col items-center gap-6 text-center">
        <p className="text-meta text-fg-muted">404</p>
        <h1 className="text-page-title">{t("title")}</h1>
        <Link href="/" className={buttonClasses({ variant: "secondary" })}>
          {t("back")}
        </Link>
      </Container>
    </main>
  );
}
