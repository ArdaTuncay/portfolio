import { setRequestLocale } from "next-intl/server";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="px-6 py-10">
      <h1>Blog</h1>
      <p>Yakında.</p>
    </main>
  );
}
