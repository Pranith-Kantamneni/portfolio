import { motion } from "framer-motion";
import { Search, Compass, Code2, CheckCircle2, Rocket } from "lucide-react";
import { developmentApproach } from "../data";

const stepDetails = [
  {
    icon: Search,
    detail: "Decompose requirements, assess the data, and scope the constraints.",
    deliverable: "Requirements spec",
  },
  {
    icon: Compass,
    detail: "Design schemas, embedding spaces, and clean API contracts.",
    deliverable: "Architecture & schema",
  },
  {
    icon: Code2,
    detail: "Write modular, typed Python with async FastAPI and SQLAlchemy.",
    deliverable: "Production codebase",
  },
  {
    icon: CheckCircle2,
    detail: "Profile latency, verify retrieval accuracy, stress-test edges.",
    deliverable: "Validation & benchmarks",
  },
  {
    icon: Rocket,
    detail: "Containerize with Docker and expose documented endpoints.",
    deliverable: "Deployment ready",
  },
];

const DevelopmentApproach = () => {
  return (
    <div className="relative">
      {/* The path draws across the five steps */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 right-0 top-[52px] hidden h-px origin-left bg-gradient-to-r from-transparent via-copper/40 to-transparent lg:block"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {developmentApproach.steps.map((step, index) => {
          const meta = stepDetails[index];
          const Icon = meta.icon;

          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="surface-card group relative flex flex-col justify-between p-4 transition-colors duration-300 hover:border-accent/40 sm:p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl leading-none text-foreground/15 transition-colors duration-300 group-hover:text-accent/70">
                    {step.number}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-foreground/10 bg-foreground/[0.03] text-foreground/50 transition-colors group-hover:border-accent/40 group-hover:text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h4 className="mt-5 font-display text-lg tracking-tight text-foreground">
                  {step.label}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-foreground/50">
                  {meta.detail}
                </p>
              </div>

              <div className="mt-5 border-t border-foreground/10 pt-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-foreground/30">
                  Output
                </span>
                <span className="mt-1 block font-mono text-[11px] text-foreground/70">
                  {meta.deliverable}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default DevelopmentApproach;
