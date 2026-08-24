type CtaLinkProps = {
  href: string;
  label: string;
  variant?: "solid" | "outline";
  external?: boolean;
};

export function CtaLink({ href, label, variant = "solid", external = false }: CtaLinkProps) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-medium tracking-wide transition-transform duration-200 ease-out will-change-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-paper focus-visible:ring-ink/50";

  const variants = {
    solid:
      "bg-ink text-paper shadow-[0_1px_2px_rgba(10,10,10,0.15),0_8px_20px_-8px_rgba(10,10,10,0.45)] hover:shadow-[0_1px_2px_rgba(10,10,10,0.18),0_14px_28px_-10px_rgba(10,10,10,0.55)]",
    outline:
      "border border-ink/70 text-ink hover:border-ink hover:bg-ink/[0.04]",
  } as const;

  return (
    <a
      href={href}
      className={`${base} ${variants[variant]}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {label}
      <span
        aria-hidden="true"
        className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      >
        →
      </span>
    </a>
  );
}
