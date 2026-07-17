import { ButtonLink } from "@/components/ui/ButtonLink";
import { DisplayHeading, Lead } from "@/components/ui/Typography";
import { routing, type Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params?: Promise<{ locale: Locale }>;
};

export default async function NotFoundPage({ params }: Props) {
  const locale = params ? (await params).locale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "notFound" });

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-container-x py-24 text-center">
      <p className="text-eyebrow uppercase tracking-[0.28em] text-accent">{t("eyebrow")}</p>
      <DisplayHeading className="mt-6">{t("title")}</DisplayHeading>
      <Lead className="mt-6 max-w-lg">{t("description")}</Lead>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <ButtonLink href="/" size="lg">
          {t("home")}
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary" size="lg">
          {t("contact")}
        </ButtonLink>
      </div>
    </main>
  );
}
