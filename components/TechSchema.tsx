type TechSchemaProps = {
  tech: string[];
  schemaLabel: string;
  stackLabel: string;
};

const PATTERN_ID = "tech-schema-grid";

export function TechSchema({ tech, schemaLabel, stackLabel }: TechSchemaProps) {
  const nodes = tech.slice(0, 6);
  const count = Math.max(nodes.length, 1);
  const width = 640;
  const height = 200;
  const midY = height / 2;
  const spacing = width / (count + 1);
  const positions = nodes.map((_, i) => spacing * (i + 1));

  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink/12 bg-paper px-6 py-6 sm:px-8 sm:py-8">
      <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-ink/25" />
      <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-ink/25" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-ink/25" />
      <span className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-ink/25" />

      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="font-sans text-[11px] font-medium tracking-[0.16em] text-smoke uppercase">
          {schemaLabel}
        </span>
        <span className="font-sans text-[11px] font-medium tracking-[0.16em] text-smoke uppercase">
          {stackLabel} / {String(nodes.length).padStart(2, "0")}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full text-ink"
        role="img"
        aria-label={`${schemaLabel}: ${nodes.join(", ")}`}
      >
        <defs>
          <pattern id={PATTERN_ID} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="currentColor" opacity="0.12" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill={`url(#${PATTERN_ID})`} />

        <line
          x1={positions[0] ?? spacing}
          y1={midY}
          x2={positions[positions.length - 1] ?? spacing}
          y2={midY}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.3"
        />

        {positions.map((x, i) => {
          const tickUp = i % 2 === 0;
          const tickY2 = tickUp ? midY - 28 : midY + 28;
          return (
            <g key={nodes[i]}>
              <line
                x1={x}
                y1={midY}
                x2={x}
                y2={tickY2}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeOpacity="0.3"
              />
              <circle cx={x} cy={midY} r="5" fill="var(--color-paper)" stroke="currentColor" strokeWidth="2" />
              <text
                x={x}
                y={tickUp ? tickY2 - 12 : tickY2 + 24}
                textAnchor="middle"
                fill="currentColor"
                fontSize="13"
                fontFamily="var(--font-sans)"
                letterSpacing="0.02em"
              >
                {nodes[i]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
