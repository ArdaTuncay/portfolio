import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Projects } from "@/components/Projects";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return {
    title: t("projelerTitle"),
    description: t("projelerDescription"),
    alternates: { canonical: `/${locale}/projeler` },
    openGraph: {
      title: t("projelerTitle"),
      description: t("projelerDescription"),
      url: `/${locale}/projeler`,
    },
  };
}

export default async function ProjelerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="min-h-svh bg-paper-alt">
      <Projects />
    </main>
  );
}
