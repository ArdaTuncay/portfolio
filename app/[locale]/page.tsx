import { setRequestLocale } from "next-intl/server";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Preloader />
      <main>
        <Hero />
      </main>
    </>
  );
}
