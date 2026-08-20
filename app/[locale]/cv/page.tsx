import { setRequestLocale } from "next-intl/server";

export default async function CvPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const cvFile = locale === "en" ? "/cv-en.pdf" : "/cv-tr.pdf";

  return (
    <main className="px-6 py-10">
      <h1>CV</h1>
      <a href={cvFile}>İndir</a>
    </main>
  );
}
