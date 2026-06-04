import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main className="mx-auto flex max-w-lg flex-1 flex-col items-start gap-4 px-4 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent">404</p>
      <h1 className="font-heading text-3xl text-primary">{t("title")}</h1>
      <p className="text-muted-foreground">{t("description")}</p>
      <Link href="/" className="text-sm font-semibold uppercase tracking-wide text-secondary underline-offset-4 hover:underline">
        {t("cta")}
      </Link>
    </main>
  );
}
