import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

export default async function BlogYaziPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  notFound();
}
