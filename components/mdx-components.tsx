import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-10 mb-4 font-display text-2xl leading-tight tracking-tight sm:text-3xl"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mt-8 mb-3 font-display text-xl leading-tight tracking-tight sm:text-2xl"
      {...props}
    />
  ),
  p: (props) => (
    <p
      className="mb-5 font-sans text-base leading-relaxed text-paper/80 sm:text-lg"
      {...props}
    />
  ),
  ul: (props) => (
    <ul
      className="mb-5 flex list-disc flex-col gap-2 pl-5 marker:text-paper/40"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="mb-5 flex list-decimal flex-col gap-2 pl-5 marker:text-paper/40"
      {...props}
    />
  ),
  li: (props) => (
    <li
      className="font-sans text-base leading-relaxed text-paper/80 sm:text-lg"
      {...props}
    />
  ),
  strong: (props) => (
    <strong className="font-semibold text-paper" {...props} />
  ),
  a: (props) => (
    <a
      className="underline decoration-paper/40 underline-offset-4 transition-colors hover:decoration-paper"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l-2 border-paper/30 pl-4 font-sans text-base text-paper/65 italic sm:text-lg"
      {...props}
    />
  ),
  code: ({ className, ...props }) =>
    className ? (
      // Fenced code block (has a language-* class from remark) — pre already
      // provides the surface/border, so this just carries the monospace type.
      <code className={`${className} font-mono text-sm`} {...props} />
    ) : (
      <code
        className="rounded bg-paper/10 px-1.5 py-0.5 font-mono text-[0.85em]"
        {...props}
      />
    ),
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-xl border border-paper/10 bg-paper/[0.06] p-4 font-mono text-sm leading-relaxed"
      {...props}
    />
  ),
};
