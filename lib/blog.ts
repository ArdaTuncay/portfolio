import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/routing";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  locale: Locale;
  coverImage?: string;
};

export type Post = PostMeta & { content: string };

function readPost(filename: string): Post {
  const slug = filename.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title,
    date: data.date,
    excerpt: data.excerpt,
    tags: data.tags ?? [],
    locale: data.locale,
    coverImage: data.coverImage,
    content,
  };
}

function readAllPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map(readPost)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

function toMeta({ slug, title, date, excerpt, tags, locale, coverImage }: Post): PostMeta {
  return { slug, title, date, excerpt, tags, locale, coverImage };
}

export function getAllPosts(locale: Locale): PostMeta[] {
  return readAllPosts()
    .filter((post) => post.locale === locale)
    .map(toMeta);
}

export function getPostBySlug(slug: string, locale: Locale): Post | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const post = readPost(`${slug}.mdx`);
  return post.locale === locale ? post : null;
}
