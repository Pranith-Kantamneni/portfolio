import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { CountUp } from "./CountUp";
import { RoleTicker } from "./RoleTicker";
import { useSectionTransition } from "../hooks/useSectionTransition";

const ease = [0.22, 1, 0.36, 1] as const;

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { goTo } = useSectionTransition();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bloomOneY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const bloomTwoY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      ref={sectionRef}
      id="arrival"
      className="grain relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-28"
    >
      {/* Light from the first chapter */}
      <motion.div
        style={{ y: bloomOneY }}
        className="bloom -right-40 -top-48 h-[30rem] w-[30rem] text-chestnut/50 sm:-right-48 sm:-top-56 sm:h-[44rem] sm:w-[44rem]"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: bloomTwoY }}
        className="bloom right-[4%] top-[30%] h-[18rem] w-[18rem] animate-float text-sand/30 sm:h-[26rem] sm:w-[26rem]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-grid opacity-[0.06]" aria-hidden="true" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/45 sm:text-[11px] sm:tracking-[0.35em]"
        >
          <span className="flex items-center gap-2.5 sm:gap-3">
            <span className="text-accent">01</span>
            <span className="h-px w-6 bg-foreground/25 sm:w-8" />
            <span>Arrival</span>
          </span>
          <span className="hidden shrink-0 sm:block">Portfolio · 2026</span>
        </motion.div>

        <h1 className="mt-7 max-w-full font-display text-[clamp(2.35rem,11.5vw,8.75rem)] font-medium leading-[0.9] tracking-[-0.045em] sm:mt-8">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease }}
              className="block text-foreground"
            >
              Kantamneni
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.22, ease }}
              className="text-outline block"
            >
              Pranith
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 sm:mt-10 md:grid-cols-12 md:items-end md:gap-6 lg:gap-10">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="max-w-lg text-[15px] leading-relaxed text-foreground/65 sm:text-lg md:col-span-5"
          >
            A Computer Science student at VIT Chennai, specializing in AI/ML. I
            build machine-learning pipelines, retrieval-augmented systems, and
            the backend architecture that holds them together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
            className="md:col-span-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/40 sm:text-[11px]">
              Currently
            </span>
            <p className="mt-1.5 flex font-display text-lg tracking-tight text-foreground sm:mt-2 sm:text-xl">
              <RoleTicker />
            </p>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-foreground/12 bg-foreground/[0.04] px-3 py-1.5 text-[11px] text-foreground/70 sm:mt-4">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Open to internship opportunities
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="hidden justify-center md:col-span-3 md:flex md:justify-end"
            aria-hidden="true"
          >
            <div className="relative flex h-40 w-40 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-foreground/15" />
              <motion.div
                style={{ rotate: orbitRotate }}
                className="absolute inset-[10px] rounded-full border border-dashed border-foreground/20"
              />
              <div className="absolute inset-[26px] rounded-full border border-foreground/[0.07]" />
              <span className="font-display text-5xl tracking-tight text-foreground">
                01
              </span>
              <span className="absolute -bottom-2 font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/40">
                Arrival
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
          className="mt-10 flex flex-col gap-5 border-t border-foreground/10 pt-5 sm:mt-14 sm:gap-6 sm:pt-6"
        >
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45 sm:gap-x-8 sm:text-[11px] sm:tracking-[0.2em]">
            <span>VIT Chennai</span>
            <span>Class of 2027</span>
            <span className="flex items-center gap-1.5">
              CGPA{" "}
              <CountUp
                to={8.26}
                decimals={2}
                immediate
                className="text-foreground/70"
              />
            </span>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-6">
              <Magnetic strength={10}>
                <a
                  href="#origins"
                  onClick={(event) => {
                    event.preventDefault();
                    goTo("origins");
                  }}
                  className="group inline-flex items-center gap-3 text-sm text-foreground"
                >
                  <span className="link-underline">Begin the journey</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                    <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic strength={8}>
                <a
                  href="#work"
                  onClick={(event) => {
                    event.preventDefault();
                    goTo("work");
                  }}
                  className="group inline-flex items-center gap-1.5 text-sm text-foreground/55 transition-colors hover:text-foreground"
                >
                  <span className="link-underline">Skip to the work</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </div>

            <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/35 md:flex">
              <span>Scroll to explore</span>
              <span className="relative block h-8 w-px overflow-hidden bg-foreground/15">
                <motion.span
                  animate={{ y: ["-100%", "180%"] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-x-0 top-0 h-3 bg-accent"
                />
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
