"use client";

import { type ReactNode, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PostMeta } from "@/lib/blog";

const easeOut = [0.16, 1, 0.3, 1] as const;

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function Blog({ posts }: { posts: PostMeta[] }) {
  const t = useTranslations("blog");
  const locale = useLocale();
  const [tag, setTag] = useState<string | null>(null);

  const allTags = useMemo(
    () => Array.from(new Set(posts.flatMap((post) => post.tags))).sort(),
    [posts]
  );

  const filtered = tag ? posts.filter((post) => post.tags.includes(tag)) : posts;

  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-void px-6 py-20 text-paper sm:px-10 sm:py-28"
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

        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <TagPill active={tag === null} onClick={() => setTag(null)}>
              {t("all")}
            </TagPill>
            {allTags.map((item) => (
              <TagPill key={item} active={tag === item} onClick={() => setTag(item)}>
                {item}
              </TagPill>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <p className="font-sans text-sm text-paper/55">{t("empty")}</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {filtered.map((post, index) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: easeOut,
                }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col gap-4 rounded-2xl border border-paper/12 bg-paper/[0.03] p-6 transition-colors duration-300 hover:bg-paper/[0.06] focus-visible:bg-paper/[0.06] focus-visible:outline-none sm:p-7"
                >
                  <div className="flex items-center gap-3 font-sans text-xs font-medium tracking-[0.12em] text-paper/45 uppercase">
                    <span>{formatDate(post.date, locale)}</span>
                    {post.tags[0] && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{post.tags[0]}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-xl leading-tight tracking-tight sm:text-2xl">
                    {post.title}
                  </h3>

                  <p className="line-clamp-3 flex-1 font-sans text-sm leading-relaxed text-paper/65 sm:text-base">
                    {post.excerpt}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-2 font-sans text-sm font-medium text-paper/85">
                    {t("read")}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function TagPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 font-sans text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/50 focus-visible:ring-offset-2 focus-visible:ring-offset-void ${
        active
          ? "border-paper bg-paper text-void"
          : "border-paper/25 text-paper hover:border-paper/60"
      }`}
    >
      {children}
    </button>
  );
}
