import { motion } from "framer-motion";
import { GraduationCap, Terminal, MapPin } from "lucide-react";
import { CountUp } from "./CountUp";

const strengths = [
  "FastAPI REST services",
  "RAG & embeddings",
  "PostgreSQL & SQLAlchemy",
  "Vector databases",
  "ML pipelines",
  "JWT authentication",
  "Docker",
];

const About = () => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      {/* The story */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8 }}
        className="surface-card p-5 sm:p-10 md:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/10 pb-4">
          <span className="flex min-w-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/45 sm:text-[11px] sm:tracking-[0.25em]">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-sand" />
            <span className="truncate">kantamneni_pranith.profile</span>
          </span>
          <span className="rounded-full border border-foreground/10 bg-foreground/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
            B.Tech 2023–2027
          </span>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-foreground/65 sm:text-base">
          <p>
            I am a Computer Science and Engineering undergraduate specializing in{" "}
            <span className="font-medium text-foreground">
              Artificial Intelligence and Machine Learning
            </span>{" "}
            at{" "}
            <span className="font-medium text-foreground">
              Vellore Institute of Technology, Chennai
            </span>
            .
          </p>
          <p>
            My work sits at the cross-section of{" "}
            <span className="font-medium text-accent">applied machine learning</span> and{" "}
            <span className="font-medium text-sand">backend engineering</span>. Rather than
            treating AI as a black box, I build robust systems around it — low-latency REST
            APIs with FastAPI, relational schemas in PostgreSQL, and
            retrieval-augmented generation pipelines with vector stores and LLM APIs.
          </p>
          <p>
            I care about code that is clean, typed, and maintainable — the kind of
            engineering that still makes sense to whoever reads it next.
          </p>
        </div>

        <div className="mt-8 border-t border-foreground/10 pt-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
            Core strengths
          </span>
          <div className="mt-3 flex flex-wrap gap-2">
            {strengths.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-1 text-xs text-foreground/70 transition-colors hover:border-sand/50 hover:text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* The markers */}
      <div className="flex flex-col gap-6 md:col-span-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="surface-card flex flex-1 flex-col justify-between p-5 sm:p-7"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sand/30 bg-sand/10 text-sand">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              In progress
            </span>
          </div>

          <div className="mt-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
              Undergraduate education
            </span>
            <h4 className="mt-1 font-display text-xl tracking-tight text-foreground">
              VIT Chennai
            </h4>
            <p className="mt-1 text-xs text-sand">B.Tech CSE (AI &amp; ML)</p>
            <p className="mt-2 text-xs text-foreground/45">Class of 2023 — 2027</p>
          </div>

          <div className="mt-6 flex items-baseline justify-between border-t border-foreground/10 pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/40">
              CGPA
            </span>
            <span className="font-display text-2xl text-foreground">
              <CountUp to={8.26} decimals={2} />{" "}
              <span className="text-xs text-foreground/40">/ 10</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="surface-card p-5 sm:p-7"
        >
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            Base location
          </div>
          <h4 className="mt-3 font-display text-lg tracking-tight text-foreground">
            Chennai / Visakhapatnam, India
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-foreground/50">
            Open to software engineering and AI/ML internships, on-site or remote.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
