import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { GraduationCap, Award, Calendar, BookOpen, CheckCircle2 } from "lucide-react";
import { education } from "../data";
import { CountUp } from "./CountUp";

const educationDetails: Record<
  number,
  { icon: typeof GraduationCap; highlights: string[]; status: string }
> = {
  0: {
    icon: GraduationCap,
    highlights: [
      "Data Structures & Algorithms",
      "Applied Machine Learning",
      "Database Systems",
      "Operating Systems",
      "Computer Networks",
    ],
    status: "In progress",
  },
  1: {
    icon: Award,
    highlights: [
      "Mathematics (Calculus & Algebra)",
      "Physics",
      "Chemistry",
      "Analytical Reasoning",
    ],
    status: "Completed",
  },
  2: {
    icon: BookOpen,
    highlights: [
      "General Science & Mathematics",
      "Foundations of Computing",
      "High academic distinction",
    ],
    status: "Completed",
  },
};

const Education = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.4,
  });

  return (
    <div
      ref={timelineRef}
      className="relative ml-2 space-y-8 border-l border-foreground/10 pl-6 sm:ml-6 sm:space-y-10 sm:pl-12"
    >
      {/* The path draws itself as you read down the timeline */}
      <motion.div
        style={{ scaleY: lineScale }}
        className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-copper via-pink to-sage/50"
        aria-hidden="true"
      />

      {education.map((edu, index) => {
        const meta = educationDetails[index];
        const Icon = meta.icon;

        return (
          <motion.div
            key={edu.institution}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: index * 0.12 }}
            whileHover={{ y: -4 }}
            className="group relative"
          >
            {/* Node on the path */}
            <div className="absolute -left-[33px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground/50 transition-colors duration-300 group-hover:border-accent group-hover:text-accent sm:-left-[61px] sm:h-8 sm:w-8">
              <Icon className="h-3.5 w-3.5" />
            </div>

            <div className="surface-card p-4 transition-colors duration-300 group-hover:border-sand/30 sm:p-8">
              <div className="flex flex-col gap-4 border-b border-foreground/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/40 sm:text-[11px] sm:tracking-[0.2em]">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span className="whitespace-nowrap">{edu.period}</span>
                    <span className="text-foreground/20">·</span>
                    <span className="whitespace-nowrap text-sand">{meta.status}</span>
                  </span>
                  <h4 className="mt-2 font-display text-xl tracking-tight text-foreground sm:text-2xl">
                    {edu.institution}
                  </h4>
                  <p className="mt-1 text-sm text-foreground/55">{edu.degree}</p>
                </div>

                <div className="shrink-0 sm:text-right">
                  <span className="font-display text-3xl text-foreground">
                    {edu.cgpa ? (
                      <CountUp to={Number.parseFloat(edu.cgpa)} decimals={2} />
                    ) : (
                      <CountUp
                        to={Number.parseFloat(edu.percentage ?? "0")}
                        decimals={1}
                        suffix="%"
                      />
                    )}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/35">
                    {edu.cgpa ? "CGPA / 10.0" : "Score"}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
                  Key areas of study
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {meta.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-foreground/10 bg-foreground/[0.02] px-3 py-1 text-xs text-foreground/60 transition-colors hover:border-foreground/25 hover:text-foreground/85"
                    >
                      <CheckCircle2 className="h-3 w-3 text-accent/80" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default Education;
