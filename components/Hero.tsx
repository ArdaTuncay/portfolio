import { useTranslations } from "next-intl";
import { Nav } from "@/components/Nav";
import { Marquee } from "@/components/Marquee";
import { CtaLink } from "@/components/CtaLink";
import { ScrollIndicator } from "@/components/ScrollIndicator";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col justify-between bg-paper px-6 py-6 sm:px-10 sm:py-8"
    >
      <header className="relative z-10 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <p className="max-w-[9.5rem] font-sans text-[11px] font-medium tracking-[0.14em] text-smoke uppercase sm:max-w-[15rem] sm:text-xs">
          {t("eyebrow")}
        </p>
        <Nav />
      </header>

      <div className="flex flex-1 items-center overflow-hidden py-4">
        <h1 className="sr-only">Arda Tuncay</h1>
        <Marquee
          text={t("name")}
          className="w-full font-display text-[clamp(3.5rem,16vw,13rem)] leading-[0.86] tracking-tight text-ink"
        />
      </div>

      <footer className="relative z-10 flex items-end justify-between gap-6">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <CtaLink href="#projeler" label={t("ctaProjects")} variant="solid" />
          <CtaLink href="#iletisim" label={t("ctaContact")} variant="outline" />
        </div>
        <ScrollIndicator />
      </footer>
    </section>
  );
}
