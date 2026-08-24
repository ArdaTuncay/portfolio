import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Link } from "@/i18n/navigation";
import { getPostBySlug } from "@/lib/blog";
import { mdxComponents } from "@/components/mdx-components";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, locale);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/${locale}/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/${locale}/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getPostBySlug(slug, locale);
  if (!post) {
    notFound();
  }

  const t = await getTranslations("blog");

  return (
    <main className="min-h-svh bg-void px-6 py-20 text-paper sm:px-10 sm:py-28">
      <article className="mx-auto flex w-full max-w-2xl flex-col">
        <Link
          href="/blog"
          className="mb-10 inline-flex w-fit items-center gap-2 font-sans text-sm font-medium text-paper/60 transition-colors hover:text-paper focus-visible:text-paper focus-visible:outline-none"
        >
          <span aria-hidden="true">←</span>
          {t("back")}
        </Link>

        <div className="mb-4 flex items-center gap-3 font-sans text-xs font-medium tracking-[0.12em] text-paper/45 uppercase">
          <span>{formatDate(post.date, locale)}</span>
          {post.tags.map((tag) => (
            <span key={tag} className="flex items-center gap-3">
              <span aria-hidden="true">·</span>
              <span>{tag}</span>
            </span>
          ))}
        </div>

        <h1 className="mb-10 font-display text-[clamp(2rem,6vw,3.5rem)] leading-[0.98] tracking-tight">
          {post.title}
        </h1>

        <div>
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>
      </article>
    </main>
  );
}
