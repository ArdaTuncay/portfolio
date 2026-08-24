import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Blog } from "@/components/Blog";
import { getAllPosts } from "@/lib/blog";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return {
    title: t("blogTitle"),
    description: t("blogDescription"),
    alternates: { canonical: `/${locale}/blog` },
    openGraph: {
      title: t("blogTitle"),
      description: t("blogDescription"),
      url: `/${locale}/blog`,
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const posts = getAllPosts(locale);

  return (
    <main className="min-h-svh bg-void">
      <Blog posts={posts} />
    </main>
  );
}
