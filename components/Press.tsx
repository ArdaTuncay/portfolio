"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { press } from "@/data/experience";

const easeOut = [0.16, 1, 0.3, 1] as const;

export function Press() {
  const t = useTranslations("press");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="basin"
      className="relative overflow-hidden bg-paper-alt px-6 py-20 text-ink sm:px-10 sm:py-28"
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

        <ul className="flex flex-col gap-4 sm:gap-5">
          {press.map((item, index) => {
            const revealed = activeIndex === index || openIndex === index;

            return (
              <motion.li
                key={item.source}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: easeOut,
                }}
                className="relative overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[0_1px_2px_rgba(10,10,10,0.04),0_16px_36px_-26px_rgba(10,10,10,0.3)] transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(10,10,10,0.06),0_28px_52px_-24px_rgba(10,10,10,0.4)] focus-within:-translate-y-1"
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() =>
                    setActiveIndex((current) => (current === index ? null : current))
                  }
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() =>
                    setActiveIndex((current) => (current === index ? null : current))
                  }
                  onClick={() =>
                    setOpenIndex((current) => (current === index ? null : index))
                  }
                  aria-expanded={revealed}
                  className="flex w-full flex-col gap-4 px-6 py-6 text-left focus-visible:outline-none sm:px-8 sm:py-7"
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
                      transition={{ duration: 0.25, ease: easeOut }}
                      className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-ink text-paper sm:h-16 sm:w-16"
                    >
                      <div
                        className="pointer-events-none absolute inset-0 opacity-[0.12]"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(45deg, currentColor 0 1px, transparent 1px 10px)",
                        }}
                      />
                      <span className="relative font-display text-xl">
                        {item.source.charAt(0)}
                      </span>
                    </motion.div>

                    <motion.p
                      initial={false}
                      animate={{
                        opacity: revealed ? 1 : 0,
                        y: revealed ? 0 : 6,
                      }}
                      transition={{ duration: 0.25, ease: easeOut }}
                      className="font-sans text-sm text-smoke sm:text-base"
                    >
                      {item.description}
                    </motion.p>
                  </div>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
