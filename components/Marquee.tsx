type MarqueeProps = {
  text: string;
  repeat?: number;
  /** Saniye cinsinden bir turun süresi. */
  speed?: number;
  className?: string;
};

export function Marquee({
  text,
  repeat = 8,
  speed = 28,
  className = "",
}: MarqueeProps) {
  const items = Array.from({ length: repeat });

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden whitespace-nowrap ${className}`}
    >
      <div
        className="inline-flex animate-marquee motion-reduce:animate-none"
        style={{ animationDuration: `${speed}s` }}
      >
        {[0, 1].map((group) => (
          <div key={group} className="inline-flex shrink-0">
            {items.map((_, i) => (
              <span key={i} className="mx-3 sm:mx-6">
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
