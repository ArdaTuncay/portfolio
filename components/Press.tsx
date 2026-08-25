"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { press, type PressMention } from "@/data/experience";
import {
  useIsMobile,
  useIsPointerFine,
  useRevealInView,
  revealMotion,
  revealEase,
} from "@/hooks/useScrollReveal";

export function Press() {
  const t = useTranslations("press");
  const isMobile = useIsMobile();
  const heading = useRevealInView<HTMLHeadingElement>(0.5);

  return (
    <section
      id="basin"
      className="relative overflow-hidden bg-paper-alt px-6 py-20 text-ink sm:px-10 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 sm:gap-14">
        <motion.h2
          ref={heading.ref}
          {...revealMotion(isMobile, heading.inView)}
          className="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.92] tracking-tight"
        >
          {t("title")}
        </motion.h2>

        <ul className="flex flex-col gap-4 sm:gap-5">
          {press.map((item, index) => (
            <PressEntry key={item.source} item={item} index={index} isMobile={isMobile} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function PressEntry({
  item,
  index,
  isMobile,
}: {
  item: PressMention;
  index: number;
  isMobile: boolean;
}) {
  const { ref, inView } = useRevealInView<HTMLLIElement>(0.4);
  const isFine = useIsPointerFine();
  const [activeIndex, setActiveIndex] = useState(false);
  // Dokunmatik cihazlarda hover yok — kart zaten gerçek bir link olduğu için
  // açıklama dokunmatikte hep görünür, farede ise hover'da ortaya çıkıyor.
  const revealed = isFine ? activeIndex : true;
  const coverImage = item.images?.[0];

  return (
    <motion.li
      ref={ref}
      {...revealMotion(isMobile, inView, { y: 24, duration: 0.6, delay: isMobile ? 0 : index * 0.08 })}
      className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[0_1px_2px_rgba(10,10,10,0.04),0_16px_36px_-26px_rgba(10,10,10,0.3)] transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(10,10,10,0.06),0_28px_52px_-24px_rgba(10,10,10,0.4)] focus-within:-translate-y-1"
    >
      {coverImage && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={coverImage}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover opacity-[0.16] transition-opacity duration-300 ease-out group-hover:opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/85 to-paper/50" />
        </div>
      )}

      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setActiveIndex(true)}
        onMouseLeave={() => setActiveIndex(false)}
        onFocus={() => setActiveIndex(true)}
        onBlur={() => setActiveIndex(false)}
        className="relative flex w-full flex-col gap-4 px-6 py-6 text-left focus-visible:outline-none sm:px-8 sm:py-7"
      >
        <div className="flex items-center justify-between gap-6">
          <span className="font-display text-[clamp(1.6rem,4.8vw,3rem)] leading-none tracking-tight">
            {item.source}
          </span>
          <span className="shrink-0 font-sans text-xs font-medium tracking-[0.14em] text-smoke uppercase sm:text-sm">
            {item.category}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: revealed ? 1 : 0,
              scale: revealed ? 1 : 0.9,
            }}
            transition={{ duration: 0.25, ease: revealEase }}
            className="relative flex h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-ink sm:h-16 sm:w-16"
          >
            {coverImage ? (
              <Image
                src={coverImage}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            ) : (
              <span className="relative flex h-full w-full items-center justify-center font-display text-xl text-paper">
                {item.source.charAt(0)}
              </span>
            )}
          </motion.div>

          <motion.p
            initial={false}
            animate={{
              opacity: revealed ? 1 : 0,
              y: revealed ? 0 : 6,
            }}
            transition={{ duration: 0.25, ease: revealEase }}
            className="font-sans text-sm text-smoke sm:text-base"
          >
            {item.description}
          </motion.p>
        </div>
      </a>
    </motion.li>
  );
}
