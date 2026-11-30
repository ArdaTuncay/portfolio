"use client";

import { type ReactNode, useRef, useState } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { projects, projectCategories, type ProjectCategory } from "@/data/projects";
import { ProjectCursor } from "@/components/ProjectCursor";
import { useIsPointerFine } from "@/hooks/useScrollReveal";

type Filter = "all" | ProjectCategory;

export function Projects() {
  const t = useTranslations("projects");
  const sectionRef = useRef<HTMLElement>(null);
  const flipRef = useRef(false);

  const [filter, setFilter] = useState<Filter>("all");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const isFine = useIsPointerFine();
  const [inside, setInside] = useState(false);
  const [flip, setFlip] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const cursorX = useSpring(rawX, { stiffness: 500, damping: 40, mass: 0.4 });
  const cursorY = useSpring(rawY, { stiffness: 500, damping: 40, mass: 0.4 });
  const cardX = useSpring(rawX, { stiffness: 140, damping: 20, mass: 0.6 });
  const cardY = useSpring(rawY, { stiffness: 140, damping: 20, mass: 0.6 });

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    rawX.set(x);
    rawY.set(y);

    const nextFlip = x > rect.width * 0.62;
    if (nextFlip !== flipRef.current) {
      flipRef.current = nextFlip;
      setFlip(nextFlip);
    }
  }

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);
  const hoveredProject =
    projects.find((project) => project.slug === hoveredSlug) ?? null;
  const hoveredIndex = hoveredProject ? projects.indexOf(hoveredProject) + 1 : 0;

  return (
    <section
      id="projeler"
      ref={sectionRef}
      onMouseMove={isFine ? handleMouseMove : undefined}
      onMouseEnter={() => setInside(true)}
      onMouseLeave={() => {
        setInside(false);
        setHoveredSlug(null);
      }}
      className="relative cursor-none overflow-hidden bg-paper-alt px-6 py-20 text-ink sm:px-10 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 sm:gap-14">
        <h2 className="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.92] tracking-tight">
          {t("title")}
        </h2>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>
            {t("all")}
          </FilterButton>
          {projectCategories.map((category) => (
            <FilterButton
              key={category}
              active={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </FilterButton>
          ))}
        </div>

        <ul>
          {filtered.map((project) => (
            <li
              key={project.slug}
              className="border-b border-dashed border-ink/25 first:border-t"
            >
              <Link
                href={`/projeler/${project.slug}`}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() =>
                  setHoveredSlug((current) =>
                    current === project.slug ? null : current
                  )
                }
                className="group flex items-center justify-between gap-6 py-6 focus-visible:outline-none sm:py-8"
              >
                <span className="font-display text-[clamp(1.5rem,4.4vw,3.25rem)] leading-none tracking-tight transition-opacity duration-200 group-hover:opacity-50 group-focus-visible:opacity-50">
                  {project.title}
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1.5 font-sans text-xs font-medium tracking-[0.14em] text-smoke uppercase sm:flex-row sm:items-center sm:gap-4">
                  <span>{project.category}</span>
                  <span
                    aria-hidden="true"
                    className="hidden h-1 w-1 rounded-full bg-ink/25 sm:block"
                  />
                  <span className="flex items-center gap-1.5 tracking-[0.12em]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        project.status === "tamamlandı" ? "bg-ink" : "bg-ink/35"
                      }`}
                    />
                    {project.status}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <ProjectCursor
        visible={isFine && inside}
        hovering={Boolean(hoveredProject)}
        project={hoveredProject}
        index={hoveredIndex}
        flip={flip}
        cursorX={cursorX}
        cursorY={cursorY}
        cardX={cardX}
        cardY={cardY}
        viewLabel={t("view")}
      />
    </section>
  );
}

function FilterButton({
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
      className={`rounded-full border px-4 py-2 font-sans text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-alt ${
        active
          ? "border-ink bg-ink text-paper"
          : "border-ink/30 text-ink hover:border-ink/70"
      }`}
    >
      {children}
    </button>
  );
}
