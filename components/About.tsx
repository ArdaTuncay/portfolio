"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Marquee } from "@/components/Marquee";
import { useIsMobile, useRevealInView, revealMotion } from "@/hooks/useScrollReveal";

export function About() {
  const t = useTranslations("about");
  const isMobile = useIsMobile();
  const heading = useRevealInView<HTMLHeadingElement>(0.5);
  const bio = useRevealInView<HTMLParagraphElement>(0.5);
  const words = useRevealInView<HTMLDivElement>(0.4);

  return (
    <section
      id="hakkimda"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-void px-6 py-20 text-paper sm:px-10 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 sm:gap-14">
        <motion.h2
          ref={heading.ref}
          {...revealMotion(isMobile, heading.inView)}
          className="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.92] tracking-tight"
        >
          {t("title")}
        </motion.h2>
        <motion.p
          ref={bio.ref}
          {...revealMotion(isMobile, bio.inView, { y: 24, delay: 0.1 })}
          className="max-w-2xl font-sans text-lg leading-relaxed text-paper/75 sm:text-xl"
        >
          {t("bio")}
        </motion.p>
      </div>

      <motion.div
        ref={words.ref}
        {...revealMotion(isMobile, words.inView, { y: 0, duration: 0.8, delay: 0.2 })}
        className="mt-16 border-y border-paper/15 py-5 sm:mt-24 sm:py-7"
      >
        <Marquee
          text={t("words")}
          speed={22}
          className="font-display text-[clamp(1.35rem,3.6vw,2.75rem)] tracking-tight text-paper/85"
        />
      </motion.div>
    </section>
  );
}
