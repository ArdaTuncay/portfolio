"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Marquee } from "@/components/Marquee";

const easeOut = [0.16, 1, 0.3, 1] as const;

export function About() {
  const t = useTranslations("about");

  return (
    <section
      id="hakkimda"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-void px-6 py-20 text-paper sm:px-10 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 sm:gap-14">
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.92] tracking-tight"
        >
          {t("title")}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.1, ease: easeOut }}
          className="max-w-2xl font-sans text-lg leading-relaxed text-paper/75 sm:text-xl"
        >
          {t("bio")}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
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
