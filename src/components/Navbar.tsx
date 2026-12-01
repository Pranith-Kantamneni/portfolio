import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { chapters } from "../journey";
import { useActiveChapter } from "../hooks/useActiveChapter";
import { Magnetic } from "./Magnetic";
import { useSectionTransition } from "../hooks/useSectionTransition";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveChapter();
  const { goTo } = useSectionTransition();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const navigate = (id: string, event: { preventDefault: () => void }) => {
    event.preventDefault();
    setIsOpen(false);
    goTo(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || isOpen
          ? "border-ink/10 bg-background/90 shadow-[0_12px_30px_-24px_rgba(41,36,33,0.55)] backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
        <a
          href="#arrival"
          onClick={(event) => navigate("arrival", event)}
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label="Kantamneni Pranith — back to the top"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink font-display text-xs font-bold tracking-tight text-vanilla transition-transform duration-300 group-hover:-rotate-6">
            KP
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-copper" />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[13px] font-medium tracking-tight text-ink sm:text-base">
              Kantamneni Pranith
            </span>
            <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.28em] text-ink/45 sm:block">
              AI/ML &amp; Backend
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:gap-7 lg:flex" aria-label="Chapters">
          {chapters.map((chapter) => {
            const isActive = chapter.id === active;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(event) => navigate(chapter.id, event)}
                aria-current={isActive ? "true" : undefined}
                className="group relative flex items-baseline gap-1.5 text-sm transition-colors"
              >
                <span
                  className={`font-mono text-[10px] transition-colors ${
                    isActive ? "text-copper" : "text-ink/25 group-hover:text-ink/50"
                  }`}
                >
                  {chapter.number}
                </span>
                <span
                  className={`tracking-tight transition-colors ${
                    isActive ? "text-ink" : "text-ink/55 group-hover:text-ink"
                  }`}
                >
                  {chapter.label}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-2 left-0 right-0 h-px bg-copper"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Magnetic className="hidden xl:block">
            <a
              href="#work"
              onClick={(event) => navigate("work", event)}
              className="group inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2 text-xs font-medium text-ink/80 transition-colors hover:border-copper hover:bg-copper hover:text-vanilla"
            >
              <span>See the work</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="-mr-1 flex h-11 w-11 items-center justify-center rounded-lg text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink lg:hidden"
            aria-label={isOpen ? "Close journey menu" : "Open journey menu"}
            aria-expanded={isOpen}
            aria-controls="journey-menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Reading progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="h-px origin-left bg-gradient-to-r from-copper via-pink to-sage"
        aria-hidden="true"
      />

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="journey-menu"
            id="journey-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/10 bg-background/95 lg:hidden"
          >
            <div className="flex max-h-[calc(100svh-4rem)] flex-col overflow-y-auto px-4 py-3 sm:px-8">
              {chapters.map((chapter, index) => {
                const isActive = chapter.id === active;
                return (
                  <motion.a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    onClick={(event) => navigate(chapter.id, event)}
                    aria-current={isActive ? "true" : undefined}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.03 * index }}
                    className="flex min-h-12 items-center justify-between gap-4 border-b border-ink/5 py-3 last:border-b-0"
                  >
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? "text-copper" : "text-ink/30"
                        }`}
                      >
                        {chapter.number}
                      </span>
                      <span
                        className={`text-sm ${
                          isActive ? "text-ink" : "text-ink/60"
                        }`}
                      >
                        {chapter.label}
                      </span>
                    </span>
                    <span className="max-w-[55%] truncate text-right text-[11px] text-ink/35">
                      {chapter.teaser}
                    </span>
                  </motion.a>
                );
              })}

              <a
                href="#work"
                onClick={(event) => navigate("work", event)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-medium text-vanilla"
              >
                See the work
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
