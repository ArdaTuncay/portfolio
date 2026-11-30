import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { projects, type Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { CtaLink } from "@/components/CtaLink";
import { TechSchema } from "@/components/TechSchema";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/${locale}/projeler/${slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/${locale}/projeler/${slug}`,
      type: "article",
    },
  };
}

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

  const t = await getTranslations("projects");

  return (
    <main className="min-h-svh bg-paper px-6 py-20 text-ink sm:px-10 sm:py-28">
      <article className="mx-auto flex w-full max-w-3xl flex-col">
        <Link
          href="/projeler"
          className="mb-10 inline-flex w-fit items-center gap-2 font-sans text-sm font-medium text-smoke transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none"
        >
          <span aria-hidden="true">←</span>
          {t("back")}
        </Link>

        <div className="mb-6 flex items-center gap-4">
          <span className="font-sans text-xs font-medium tracking-[0.14em] text-smoke uppercase">
            {project.category}
          </span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/25" />
          <span className="flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.12em] text-smoke uppercase">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.status === "tamamlandı" ? "bg-ink" : "bg-ink/35"
              }`}
            />
            {project.status}
          </span>
        </div>

        <h1 className="mb-8 font-display text-[clamp(2.25rem,7vw,4.5rem)] leading-[0.98] tracking-tight">
          {project.title}
        </h1>

        <p className="mb-10 max-w-2xl font-sans text-lg leading-relaxed text-ink/75 sm:text-xl">
          {project.description}
        </p>

        <div className="mb-10 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-ink/20 px-3 py-1.5 font-sans text-xs tracking-wide text-ink/70"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.links?.github || project.links?.demo || project.links?.download) && (
          <div className="mb-12 flex flex-wrap items-center gap-3 sm:gap-4">
            {project.links?.github && (
              <CtaLink href={project.links.github} label={t("github")} variant="solid" external />
            )}
            {project.links?.demo && (
              <CtaLink href={project.links.demo} label={t("demo")} variant="outline" external />
            )}
            {project.links?.download && (
              <CtaLink href={project.links.download} label={t("download")} variant="outline" external />
            )}
          </div>
        )}

        <TechSchema tech={project.tech} schemaLabel={t("schema")} stackLabel={t("stack")} />

        {project.images && project.images.length > 0 && (
          <div className="mt-8 flex flex-col gap-6">
            {groupImages(project.images).map((group, index) =>
              group.mobile ? (
                <div
                  key={`m-${index}`}
                  className="grid grid-cols-2 items-start gap-4 sm:gap-6 md:grid-cols-3"
                >
                  {group.items.map((image) => (
                    <div
                      key={image.src}
                      className="overflow-hidden rounded-2xl border border-ink/12"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={780}
                        height={1700}
                        className="h-auto w-full"
                        sizes="(min-width: 768px) 250px, 50vw"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                group.items.map((image) => (
                  <div
                    key={image.src}
                    className="overflow-hidden rounded-2xl border border-ink/12"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={2000}
                      height={1143}
                      className="h-auto w-full"
                      sizes="(min-width: 768px) 768px, 100vw"
                    />
                  </div>
                ))
              ),
            )}
          </div>
        )}
      </article>
    </main>
  );
}

type ProjectImage = NonNullable<Project["images"]>[number];

// Ardışık telefon görüntülerini yan yana bir ızgarada, masaüstü görüntülerini tek tek gösterir.
function groupImages(images: ProjectImage[]) {
  const groups: { mobile: boolean; items: ProjectImage[] }[] = [];
  for (const image of images) {
    const mobile = Boolean(image.mobile);
    const last = groups[groups.length - 1];
    if (last && last.mobile === mobile) last.items.push(image);
    else groups.push({ mobile, items: [image] });
  }
  return groups;
}
