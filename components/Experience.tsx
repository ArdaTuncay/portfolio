"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { experience, type Experience as ExperienceItemType } from "@/data/experience";
import { useIsMobile, useRevealInView, revealMotion } from "@/hooks/useScrollReveal";

export function Experience() {
  const t = useTranslations("experience");
  const isMobile = useIsMobile();
  const heading = useRevealInView<HTMLHeadingElement>(0.5);
  const line = useRevealInView<HTMLDivElement>(0.3);

  return (
    <section
      id="deneyim"
      className="relative overflow-hidden bg-void px-6 py-20 text-paper sm:px-10 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-14 sm:gap-20">
        <motion.h2
          ref={heading.ref}
          {...revealMotion(isMobile, heading.inView)}
          className="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.92] tracking-tight"
        >
          {t("title")}
        </motion.h2>

        <div className="relative">
          <motion.div
            ref={line.ref}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-paper/15 sm:left-[7px]"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: line.inView ? 1 : 0 }}
            transition={{ duration: isMobile ? 0.5 : 1, ease: [0.16, 1, 0.3, 1] }}
          />

          <ol className="flex flex-col gap-14 sm:gap-16">
            {experience.map((item, index) => (
              <ExperienceEntry key={item.title} item={item} index={index} isMobile={isMobile} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ExperienceEntry({
  item,
  index,
  isMobile,
}: {
  item: ExperienceItemType;
  index: number;
  isMobile: boolean;
}) {
  const { ref, inView } = useRevealInView<HTMLLIElement>(0.4);

  return (
    <motion.li
      ref={ref}
      {...revealMotion(isMobile, inView, { y: 28, duration: 0.6, delay: isMobile ? 0 : index * 0.12 })}
      className="relative pl-8 sm:pl-12"
    >
      <span className="absolute top-1.5 left-0 h-2.5 w-2.5 rounded-full bg-paper sm:h-3.5 sm:w-3.5" />

      <span className="font-sans text-xs font-medium tracking-[0.14em] text-paper/50 uppercase">
        {item.period}
      </span>
      <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight sm:text-3xl">
        {item.title}
      </h3>
      <p className="mt-1 font-sans text-sm text-paper/60 sm:text-base">
        {item.organization}
        {item.location && ` · ${item.location}`}
      </p>

      <ul className="mt-4 flex flex-col gap-2">
        {item.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex gap-3 font-sans text-sm leading-relaxed text-paper/75 sm:text-base"
          >
            <span aria-hidden="true" className="text-paper/35">
              —
            </span>
            {bullet}
          </li>
        ))}
      </ul>

      {item.tech && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-paper/20 px-2.5 py-1 font-sans text-[11px] tracking-wide text-paper/70"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </motion.li>
  );
}
