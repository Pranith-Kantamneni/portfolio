import { motion } from "framer-motion";
import { Calendar, MapPin, CheckCircle2, Building2 } from "lucide-react";
import { experience } from "../data";

const Experience = () => {
  return (
    <div className="space-y-8">
      {experience.map((exp, index) => (
        <motion.div
          key={exp.company}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className="surface-card overflow-hidden"
        >
          <div className="grid grid-cols-1 gap-6 p-5 sm:gap-8 sm:p-9 lg:grid-cols-12 lg:gap-10">
            {/* Identity */}
            <div className="flex flex-col gap-5 border-b border-foreground/10 pb-7 lg:col-span-4 lg:justify-between lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sand/30 bg-sand/10 text-sand">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-2xl tracking-tight text-foreground">
                    {exp.company}
                  </h4>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Machine learning division
                  </span>
                </div>
              </div>

              <div>
                <p className="font-display text-lg text-foreground">{exp.position}</p>
                <p className="mt-2 flex items-center gap-2 font-mono text-[11px] text-foreground/45">
                  <Calendar className="h-3.5 w-3.5 text-accent" />
                  {exp.period}
                </p>
                <p className="mt-1 flex items-center gap-2 font-mono text-[11px] text-foreground/45">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {exp.location}
                </p>
              </div>

              <div className="space-y-2 rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-foreground/40">Domain</span>
                  <span className="text-foreground/80">Healthcare AI</span>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-foreground/40">Core algorithm</span>
                  <span className="text-sand">Isolation Forest</span>
                </div>
              </div>
            </div>

            {/* Story */}
            <div className="space-y-6 lg:col-span-8">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
                  Role overview
                </span>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65 sm:text-base">
                  {exp.description}
                </p>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
                  Responsibilities &amp; deliverables
                </span>
                <ul className="mt-3 grid gap-2.5">
                  {exp.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-3 rounded-xl border border-foreground/[0.07] bg-foreground/[0.02] p-3.5 text-xs leading-relaxed text-foreground/70 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
                  Technologies
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-1 text-xs text-foreground/70 transition-colors hover:border-sand/50 hover:text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Experience;
