"use client";

import { motion, type MotionValue } from "framer-motion";
import type { Project } from "@/data/projects";

const easeOut = [0.16, 1, 0.3, 1] as const;

type ProjectCursorProps = {
  visible: boolean;
  hovering: boolean;
  project: Project | null;
  index: number;
  flip: boolean;
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  cardX: MotionValue<number>;
  cardY: MotionValue<number>;
  viewLabel: string;
};

export function ProjectCursor({
  visible,
  hovering,
  project,
  index,
  flip,
  cursorX,
  cursorY,
  cardX,
  cardY,
  viewLabel,
}: ProjectCursorProps) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20"
        style={{ x: cursorX, y: cursorY }}
      >
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-paper"
          animate={{
            width: hovering ? 84 : 14,
            height: hovering ? 84 : 14,
            opacity: visible ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: easeOut }}
        >
          <motion.span
            animate={{ opacity: hovering ? 1 : 0 }}
            transition={{ duration: 0.15 }}
            className="font-sans text-[11px] font-medium tracking-[0.12em] uppercase"
          >
            {viewLabel}
          </motion.span>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10"
        style={{ x: cardX, y: cardY }}
      >
        <div
          className={`-translate-y-1/2 ${flip ? "-translate-x-[calc(100%+28px)]" : "translate-x-[28px]"}`}
        >
          <motion.div
            className="w-64 overflow-hidden rounded-lg border border-paper/10 bg-ink text-paper shadow-[0_20px_50px_-20px_rgba(10,10,10,0.55)]"
            animate={{
              opacity: visible && hovering && project ? 1 : 0,
              scale: visible && hovering && project ? 1 : 0.94,
            }}
            transition={{ duration: 0.25, ease: easeOut }}
          >
            {project && (
              <div className="relative flex flex-col gap-4 p-5">
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, currentColor 0 1px, transparent 1px 14px)",
                  }}
                />
                <div className="relative flex items-center justify-between">
                  <span className="font-display text-3xl tracking-tight text-paper/45">
                    {String(index).padStart(2, "0")}
                  </span>
                  <span className="flex items-center gap-1.5 font-sans text-[10px] font-medium tracking-[0.12em] text-paper/60 uppercase">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        project.status === "tamamlandı"
                          ? "bg-paper"
                          : "bg-paper/35"
                      }`}
                    />
                    {project.status}
                  </span>
                </div>
                <div className="relative flex flex-col gap-1">
                  <span className="font-display text-xl leading-tight tracking-tight">
                    {project.title}
                  </span>
                  <span className="font-sans text-xs tracking-[0.1em] text-paper/55 uppercase">
                    {project.category}
                  </span>
                </div>
                <div className="relative flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-paper/20 px-2 py-1 font-sans text-[10px] tracking-wide text-paper/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
