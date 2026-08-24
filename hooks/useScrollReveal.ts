"use client";

import { useEffect, useRef, useState } from "react";

export const revealEase = [0.16, 1, 0.3, 1] as const;

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isMobile;
}

/**
 * Gerçek fare olup olmadığını (pointer: fine) bildirir. Dokunmatik
 * cihazlarda tap, karşılığında mouseleave/blur gelmeyen sentetik bir
 * mouseenter/focus tetikleyebiliyor — hover state'i buna göre kapatmak
 * gerekiyor, aksi halde hover ile açılan bir kart tap sonrası "yapışık"
 * kalabiliyor.
 */
export function useIsPointerFine() {
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setIsFine(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsFine(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isFine;
}

/**
 * whileInView yerine: nav anchor-jump ile bir bölüme anında atlandığında
 * (ör. #basin), IntersectionObserver kurulmadan önce öğe zaten viewport
 * içinde olabiliyor ve tarayıcıya göre ilk callback kaçabiliyor. Bu yüzden
 * observer kurulmadan önce mount anında bir defalık manuel görünürlük
 * kontrolü de yapılıyor.
 */
export function useRevealInView<T extends HTMLElement>(amount = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isInitiallyVisible = () => {
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      const visibleHeight = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);
      const ratio = rect.height > 0 ? Math.max(0, visibleHeight) / rect.height : 0;
      return ratio >= amount;
    };

    if (isInitiallyVisible()) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: amount }
    );
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, inView };
}

/** Mobilde ağır slide+fade yerine sade opacity fade-in. */
export function revealMotion(
  isMobile: boolean,
  inView: boolean,
  { y = 32, duration = 0.7, delay = 0 }: { y?: number; duration?: number; delay?: number } = {}
) {
  return {
    initial: { opacity: 0, y: isMobile ? 0 : y },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: isMobile ? 0 : y },
    transition: { duration: isMobile ? Math.min(duration, 0.4) : duration, delay, ease: revealEase },
  };
}
