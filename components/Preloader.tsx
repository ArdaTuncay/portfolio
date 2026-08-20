"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";

const STORAGE_KEY = "arda-portfolio-preloader-seen";
const DISPLAY_MS = 1400;

export function Preloader() {
  const t = useTranslations("preloader");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) {
      setVisible(false);
      return;
    }

    sessionStorage.setItem(STORAGE_KEY, "1");
    const timer = window.setTimeout(() => setVisible(false), DISPLAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-paper"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            className="font-display px-4 text-center text-[16vw] leading-[0.9] tracking-tight text-ink sm:text-[9vw]"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {t("name")}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
