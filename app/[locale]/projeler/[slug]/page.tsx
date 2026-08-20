import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { projects } from "@/data/projects";

export default async function ProjeDetayPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  return (
    <main className="px-6 py-10">
      <h1>{project.title}</h1>
      <p>{project.description}</p>
    </main>
  );
}
