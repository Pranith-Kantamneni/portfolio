type MarqueeProps = {
  items: string[];
  className?: string;
};

/**
 * A slow editorial ticker used between chapters. It is deliberately quiet —
 * a tinted band with hairline edges rather than a hard dark slide break — so
 * the page keeps reading as one continuous document.
 */
export const Marquee = ({ items, className = "" }: MarqueeProps) => {
  const track = [...items, ...items];

  return (
    <div
      className={`mask-fade-x relative overflow-hidden border-y border-ink/10 bg-ink/[0.045] py-3.5 ${className}`}
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap will-change-transform hover:[animation-play-state:paused] sm:gap-10">
        {track.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 sm:gap-10">
            <span className="font-display text-base tracking-tight text-foreground/55 sm:text-lg">
              {item}
            </span>
            <span className="h-1 w-1 rotate-45 bg-copper/60" />
          </span>
        ))}
      </div>
    </div>
  );
};
