import { setRequestLocale } from "next-intl/server";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Press } from "@/components/Press";
import { Blog } from "@/components/Blog";
import { Contact } from "@/components/Contact";
import { getAllPosts } from "@/lib/blog";
import type { Locale } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const posts = getAllPosts(locale);

  return (
    <>
      <Preloader />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Press />
        <Blog posts={posts} />
        <Contact />
      </main>
    </>
  );
}
