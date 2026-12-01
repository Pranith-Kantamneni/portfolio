import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealText } from "./RevealText";

type Tone = "pink" | "copper" | "tan" | "blush";

const blooms: Record<Tone, string> = {
  pink: "text-pink/45",
  copper: "text-copper/20",
  tan: "text-tan/70",
  blush: "text-blush/90",
};

type ChapterProps = {
  id: string;
  number: string;
  label: string;
  title: ReactNode;
  intro: string;
  tone?: Tone;
  children: ReactNode;
};

const ease = [0.22, 1, 0.36, 1] as const;

export const Chapter = ({
  id,
  number,
  label,
  title,
  intro,
  tone = "blush",
  children,
}: ChapterProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const ghostY = useTransform(scrollYProgress, [0, 1], [70, -70]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative scroll-mt-16 py-16 sm:py-24 lg:py-32"
    >
      {/* Ambient wash that gives each chapter its own light */}
      <div
        className={`bloom -top-32 right-[-15%] h-[26rem] w-[26rem] sm:h-[34rem] sm:w-[34rem] ${blooms[tone]}`}
        aria-hidden="true"
      />

      {/* Ghost chapter number, drifting as you scroll */}
      <motion.span
        style={{ y: ghostY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-6 hidden select-none font-display text-[15rem] leading-none tracking-tighter text-foreground/[0.05] lg:block"
      >
        {number}
      </motion.span>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.7, ease }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] sm:gap-4 sm:text-[11px]">
            <span className="text-accent">{number}</span>
            <span className="h-px w-8 bg-foreground/25 sm:w-10" />
            <span className="text-foreground/50">{label}</span>
          </div>

          <h2 className="mt-5 text-balance font-display text-[clamp(2rem,5.6vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.035em] text-foreground sm:mt-6">
            {title}
          </h2>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-foreground/65 sm:mt-6 sm:text-lg">
            <RevealText text={intro} delay={0.08} />
          </p>
        </motion.header>

        <div className="mt-12 space-y-16 sm:mt-20 sm:space-y-24">
          {children}
        </div>
      </div>
    </section>
  );
};

type BlockHeaderProps = {
  label: string;
  title: string;
  description?: string;
};

export const BlockHeader = ({ label, title, description }: BlockHeaderProps) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, ease }}
    className="mb-6 max-w-2xl sm:mb-8"
  >
    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent sm:text-[11px]">
      {label}
    </span>
    <h3 className="mt-2 text-balance font-display text-xl tracking-tight text-foreground sm:text-3xl">
      {title}
    </h3>
    {description && (
      <p className="mt-2 text-sm leading-relaxed text-foreground/60 sm:mt-3 sm:text-base">
        {description}
      </p>
    )}
  </motion.div>
);
