import { setRequestLocale } from "next-intl/server";
import { projects } from "@/data/projects";

export default async function ProjelerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="px-6 py-10">
      <h1>Projeler</h1>
      <ul>
        {projects.map((project) => (
          <li key={project.slug}>{project.title}</li>
        ))}
      </ul>
    </main>
  );
}
