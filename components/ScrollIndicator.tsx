import { useTranslations } from "next-intl";

export function ScrollIndicator() {
  const t = useTranslations("hero");

  return (
    <div className="flex flex-col items-center gap-2 text-ink">
      <span className="font-sans text-xs font-medium tracking-[0.14em] uppercase">
        {t("scroll")}
      </span>
      <svg
        aria-hidden="true"
        width="14"
        height="20"
        viewBox="0 0 14 20"
        className="animate-bounce-y motion-reduce:animate-none"
      >
        <path
          d="M1 1L7 7L13 1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1 12L7 18L13 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
