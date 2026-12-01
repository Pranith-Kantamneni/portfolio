import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { chapters } from "../journey";
import { useActiveChapter } from "../hooks/useActiveChapter";
import { useSectionTransition } from "../hooks/useSectionTransition";

export const JourneyRail = () => {
  const active = useActiveChapter();
  const { goTo } = useSectionTransition();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const dotTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <nav
      aria-label="Journey progress"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 2xl:block"
    >
      <div className="relative flex flex-col gap-7 pl-6">
        {/* Track */}
        <div className="absolute bottom-2 left-[3px] top-2 w-px bg-foreground/12" aria-hidden="true" />
        <motion.div
          className="absolute left-[3px] top-2 w-px origin-top bg-gradient-to-b from-copper via-pink to-sage"
          style={{ scaleY: progress, height: "calc(100% - 1rem)" }}
          aria-hidden="true"
        />
        <motion.div
          style={{ top: dotTop }}
          className="absolute left-[3.5px] top-2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper shadow-[0_0_14px_3px_rgba(167,95,55,0.4)]"
          aria-hidden="true"
        />

        {chapters.map((chapter) => {
          const isActive = chapter.id === active;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              onClick={(event) => {
                event.preventDefault();
                goTo(chapter.id);
              }}
              className="group relative flex items-center gap-3"
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={`absolute -left-6 h-[7px] w-[7px] rounded-full border transition-all duration-300 ${
                  isActive
                    ? "scale-125 border-copper bg-copper shadow-[0_0_12px_2px_rgba(167,95,55,0.45)]"
                    : "border-foreground/30 bg-background group-hover:border-foreground/60"
                }`}
              />
              <span
                className={`font-mono text-[10px] tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? "text-accent" : "text-foreground/25 group-hover:text-foreground/60"
                }`}
              >
                {chapter.number}
              </span>
              <span
                className={`text-[11px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-foreground"
                    : "-translate-x-1 text-foreground/0 group-hover:translate-x-0 group-hover:text-foreground/60"
                }`}
              >
                {chapter.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
