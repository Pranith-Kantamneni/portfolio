import { motion } from "framer-motion";
import { BrainCircuit, Server, Sparkles, ArrowRight } from "lucide-react";
import { whatIBuild } from "../data";

const domainMeta = [
  { icon: BrainCircuit, tag: "Algorithms & LLMs", tone: "text-accent border-accent/30 bg-accent/10" },
  { icon: Server, tag: "High-throughput APIs", tone: "text-sand border-sand/30 bg-sand/10" },
  { icon: Sparkles, tag: "Intelligent products", tone: "text-foreground/70 border-foreground/20 bg-foreground/[0.06]" },
];

const WhatIBuild = () => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {whatIBuild.map((category, index) => {
        const meta = domainMeta[index % domainMeta.length];
        const Icon = meta.icon;

        return (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: index * 0.12 }}
            whileHover={{ y: -5 }}
            className="surface-card group flex flex-col justify-between p-5 transition-colors duration-300 hover:border-foreground/20 sm:p-7"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border ${meta.tone}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/35">
                  {meta.tag}
                </span>
              </div>

              <h4 className="font-display text-2xl tracking-tight text-foreground">
                {category.title}
              </h4>

              <ul className="mt-5 space-y-2.5">
                {category.description.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-foreground/55"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-foreground/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/35">
              <span>Production focused</span>
              <ArrowRight className="h-4 w-4 text-foreground/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default WhatIBuild;
