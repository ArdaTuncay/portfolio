import { setRequestLocale } from "next-intl/server";
import { Blog } from "@/components/Blog";
import { getAllPosts } from "@/lib/blog";
import type { Locale } from "@/i18n/routing";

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
