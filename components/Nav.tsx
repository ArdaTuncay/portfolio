import { useTranslations } from "next-intl";

const links = [
  { key: "about", href: "#hakkimda" },
  { key: "projects", href: "#projeler" },
  { key: "blog", href: "#blog" },
  { key: "contact", href: "#iletisim" },
] as const;

export function Nav() {
  const t = useTranslations("nav");

  return (
    <nav className="pointer-events-auto flex flex-wrap items-center justify-end gap-x-3 gap-y-1 sm:gap-x-8">
      {links.map((link) => (
        <a
          key={link.key}
          href={link.href}
          className="font-sans text-[10px] font-medium tracking-[0.08em] text-ink uppercase transition-opacity hover:opacity-60 focus-visible:opacity-60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink/40 rounded-xs sm:text-xs sm:tracking-[0.14em]"
        >
          {t(link.key)}
        </a>
      ))}
    </nav>
  );
}
