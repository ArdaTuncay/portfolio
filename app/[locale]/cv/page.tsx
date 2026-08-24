import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { publicFileExists } from "@/lib/files";
import { CtaLink } from "@/components/CtaLink";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return {
    title: t("cvTitle"),
    description: t("cvDescription"),
    alternates: { canonical: `/${locale}/cv` },
    openGraph: {
      title: t("cvTitle"),
      description: t("cvDescription"),
      url: `/${locale}/cv`,
    },
  };
}

export default async function CvPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("cv");
  const tAbout = await getTranslations("about");

  const hasTr = publicFileExists("cv-tr.pdf");
  const hasEn = publicFileExists("cv-en.pdf");

  return (
    <main className="min-h-svh bg-paper px-6 py-20 text-ink sm:px-10 sm:py-28">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-16 sm:gap-20">
        <h1 className="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.92] tracking-tight">
          {t("title")}
        </h1>

        <section className="flex flex-col gap-4">
          <h2 className="font-sans text-xs font-medium tracking-[0.16em] text-smoke uppercase">
            {t("aboutTitle")}
          </h2>
          <p className="max-w-2xl font-sans text-lg leading-relaxed text-ink/75 sm:text-xl">
            {tAbout("bio")}
          </p>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-sans text-xs font-medium tracking-[0.16em] text-smoke uppercase">
            {t("skillsTitle")}
          </h2>
          <div className="flex flex-col gap-6">
            {skills.map((group) => (
              <div key={group.category} className="flex flex-col gap-3">
                <h3 className="font-display text-lg tracking-tight text-ink/85">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/20 px-3 py-1.5 font-sans text-xs tracking-wide text-ink/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-sans text-xs font-medium tracking-[0.16em] text-smoke uppercase">
            {t("experienceTitle")}
          </h2>
          <ul className="flex flex-col gap-6">
            {experience.map((item) => (
              <li key={item.title} className="border-b border-ink/10 pb-6 last:border-b-0 last:pb-0">
                <span className="font-sans text-xs font-medium tracking-[0.12em] text-smoke uppercase">
                  {item.period}
                </span>
                <h3 className="mt-1.5 font-display text-xl leading-tight tracking-tight sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 font-sans text-sm text-ink/65 sm:text-base">
                  {item.organization}
                  {item.location && ` · ${item.location}`}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-sans text-xs font-medium tracking-[0.16em] text-smoke uppercase">
            {t("downloadTitle")}
          </h2>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {hasTr ? (
              <CtaLink href="/cv-tr.pdf" label={t("downloadTr")} variant="solid" external />
            ) : (
              <ComingSoonPill label={t("downloadTr")} comingSoon={t("comingSoon")} />
            )}
            {hasEn ? (
              <CtaLink href="/cv-en.pdf" label={t("downloadEn")} variant="outline" external />
            ) : (
              <ComingSoonPill label={t("downloadEn")} comingSoon={t("comingSoon")} />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function ComingSoonPill({ label, comingSoon }: { label: string; comingSoon: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-ink/25 px-6 py-3 font-sans text-sm font-medium tracking-wide text-smoke">
      {label}
      <span aria-hidden="true" className="text-ink/30">
        ·
      </span>
      {comingSoon}
    </span>
  );
}
