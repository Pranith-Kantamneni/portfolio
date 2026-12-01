import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, GitBranch } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { RevealText } from "./RevealText";
import { useSectionTransition } from "../hooks/useSectionTransition";

const GITHUB = "https://github.com/Pranith-Kantamneni";

const Footer = () => {
  const { goTo } = useSectionTransition();

  return (
    <footer
      className="relative overflow-hidden border-t border-foreground/10 py-14 sm:py-20"
      style={{ paddingBottom: "calc(3.5rem + env(safe-area-inset-bottom))" }}
    >
      <div
        className="bloom left-1/2 top-full h-[26rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 text-blush/90"
        aria-hidden="true"
      />

      {/* Oversized ghost signature */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-3.5rem] select-none whitespace-nowrap text-center font-display text-[clamp(3.5rem,15vw,13rem)] leading-none tracking-tighter text-foreground/[0.04]"
      >
        Pranith
      </span>

      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-4 text-center sm:px-8 lg:px-12">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 h-px w-20 origin-center bg-gradient-to-r from-transparent via-copper to-transparent sm:mb-10 sm:w-24"
          aria-hidden="true"
        />

        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-foreground/35">
          06 · Horizon
        </span>

        <p className="mt-4 max-w-xl text-balance font-display text-2xl leading-snug tracking-tight text-foreground sm:mt-5 sm:text-3xl">
          <RevealText text="The current chapter ends here. The next one is already being written." />
        </p>

        <div className="mt-8 flex items-center gap-3 sm:mt-10">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink font-display text-[10px] font-bold text-vanilla">
            KP
          </span>
          <span className="font-display text-base tracking-tight text-foreground">
            Kantamneni Pranith
          </span>
        </div>

        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
          AI/ML Engineer · Backend Developer
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
          <Magnetic strength={10}>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-medium text-vanilla transition-colors hover:bg-copper"
            >
              <GitBranch className="h-3.5 w-3.5" />
              View GitHub
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>

          <Magnetic strength={12}>
            <a
              href="#arrival"
              onClick={(event) => {
                event.preventDefault();
                goTo("arrival");
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/50 transition-colors hover:border-copper/60 hover:text-foreground"
            >
              Back to the beginning
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
        </div>

        <p className="mt-8 text-[11px] text-foreground/25 sm:mt-10">
          © {new Date().getFullYear()} Kantamneni Pranith. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
