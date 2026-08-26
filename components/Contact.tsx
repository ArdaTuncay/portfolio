"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ContactModal } from "@/components/ContactModal";
import { useIsMobile, useRevealInView, revealMotion } from "@/hooks/useScrollReveal";

const socialLinks = [
  { key: "github", href: "https://github.com/ArdaTuncay" },
  { key: "linkedin", href: "https://linkedin.com/in/arda-tuncay-a893532a4" },
  { key: "email", href: "mailto:ceng.ardatuncay@gmail.com" },
] as const;

export function Contact() {
  const t = useTranslations("contact");
  const [open, setOpen] = useState(false);
  const year = new Date().getFullYear();
  const isMobile = useIsMobile();
  const header = useRevealInView<HTMLDivElement>(0.5);
  const outline = useRevealInView<HTMLDivElement>(0.3);

  return (
    <section
      id="iletisim"
      className="relative overflow-hidden bg-paper-alt px-6 py-20 text-ink sm:px-10 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 sm:gap-20">
        <motion.div
          ref={header.ref}
          {...revealMotion(isMobile, header.inView)}
          className="flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2 className="font-display text-[clamp(2.5rem,8.5vw,6.5rem)] leading-[0.92] tracking-tight">
            {t("title")}
          </h2>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-ink px-7 py-4 font-sans text-sm font-medium tracking-wide text-paper shadow-[0_1px_2px_rgba(10,10,10,0.15),0_8px_20px_-8px_rgba(10,10,10,0.45)] transition-transform duration-200 ease-out will-change-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-alt"
          >
            {t("cta")}
            <span
              aria-hidden="true"
              className="text-lg transition-transform duration-200 ease-out group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </motion.div>

        <motion.div
          ref={outline.ref}
          aria-hidden="true"
          {...revealMotion(isMobile, outline.inView, { y: 0, duration: 0.9, delay: 0.15 })}
          className="overflow-hidden"
        >
          <p className="text-outline select-none whitespace-nowrap font-display text-[clamp(3rem,14vw,10.5rem)] leading-[0.85] tracking-tight">
            ARDA TUNCAY
          </p>
        </motion.div>

        <div className="flex flex-col gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {socialLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                target={link.key === "email" ? undefined : "_blank"}
                rel={link.key === "email" ? undefined : "noreferrer"}
                className="font-sans text-sm font-medium tracking-wide text-ink/70 underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline focus-visible:text-ink focus-visible:underline focus-visible:outline-none"
              >
                {t(`social.${link.key}`)}
              </a>
            ))}
            <Link
              href="/cv"
              className="font-sans text-sm font-medium tracking-wide text-ink/70 underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline focus-visible:text-ink focus-visible:underline focus-visible:outline-none"
            >
              {t("social.cv")}
            </Link>
          </div>
          <p className="font-sans text-xs tracking-wide text-smoke">
            © {year} Arda Tuncay. {t("rights")}
          </p>
        </div>
      </div>

      <ContactModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
