import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, GitBranch, X } from "lucide-react";
import type { Project } from "../projects";

type ProjectDetailProps = {
  project: Project | null;
  onClose: () => void;
};

const SectionTitle = ({ children }: { children: string }) => (
  <h3 className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper">
    {children}
  </h3>
);

const ProjectDetail = ({ project, onClose }: ProjectDetailProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      window.clearTimeout(focusTimer);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[95]" role="presentation">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-ink/80"
            onClick={onClose}
            aria-hidden="true"
          />

          <div
            className="absolute inset-0 overflow-y-auto overscroll-contain p-2.5 sm:p-6 md:p-10"
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`project-title-${project.id}`}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.985 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-vanilla/15 bg-ink text-vanilla shadow-[0_40px_120px_-40px_rgba(0,0,0,0.75)] sm:rounded-3xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-3 rounded-t-2xl border-b border-vanilla/10 bg-ink px-4 py-4 sm:gap-4 sm:rounded-t-3xl sm:px-9 sm:py-5">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper">
                    {project.category}
                  </span>
                  <h2
                    id={`project-title-${project.id}`}
                    className="mt-2 font-display text-2xl tracking-tight sm:text-3xl"
                  >
                    {project.name}
                  </h2>
                  <p className="mt-1 text-xs text-vanilla/50 sm:text-sm">
                    {project.tagline}
                    {project.context ? ` · ${project.context}` : ""}
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-vanilla/15 text-vanilla/60 transition-colors hover:border-copper hover:bg-copper hover:text-vanilla"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-7 px-4 py-6 sm:space-y-8 sm:px-9 sm:py-9">
                <section className="space-y-3">
                  <SectionTitle>Overview</SectionTitle>
                  <p className="text-sm leading-relaxed text-vanilla/75 sm:text-base">
                    {project.description}
                  </p>
                </section>

                <div className="grid gap-8 sm:grid-cols-2">
                  <section className="space-y-3">
                    <SectionTitle>Problem</SectionTitle>
                    <p className="text-sm leading-relaxed text-vanilla/70">{project.problem}</p>
                  </section>
                  <section className="space-y-3">
                    <SectionTitle>Solution</SectionTitle>
                    <p className="text-sm leading-relaxed text-vanilla/70">{project.solution}</p>
                  </section>
                </div>

                <section className="space-y-3">
                  <SectionTitle>Key features</SectionTitle>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-xl border border-vanilla/10 bg-vanilla/[0.03] px-3 py-2.5 text-xs leading-relaxed text-vanilla/75"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-3">
                  <SectionTitle>Technical implementation</SectionTitle>
                  <ol className="space-y-2.5">
                    {project.implementation.map((step, index) => (
                      <li key={step} className="flex gap-3 text-sm text-vanilla/70">
                        <span className="font-mono text-[10px] text-copper">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="space-y-3">
                  <SectionTitle>Technology stack</SectionTitle>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-vanilla/15 bg-vanilla/[0.05] px-2.5 py-1 text-xs text-vanilla/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                <section className="space-y-3">
                  <SectionTitle>Results and achievements</SectionTitle>
                  {project.results.length ? (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {project.results.map((result) => (
                        <div
                          key={result.label}
                          className="rounded-xl border border-vanilla/10 bg-vanilla/[0.03] px-4 py-3"
                        >
                          <p className="font-mono text-xs text-vanilla">{result.value}</p>
                          <p className="mt-1 text-[11px] text-vanilla/50">{result.label}</p>
                          {result.note && (
                            <p className="mt-1 text-[10px] text-vanilla/35">{result.note}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-vanilla/50">
                      No published benchmark figures for this project.
                    </p>
                  )}
                </section>

                <div className="rounded-2xl border border-copper/25 bg-copper/[0.08] px-5 py-4">
                  <SectionTitle>Why it matters</SectionTitle>
                  <p className="mt-2 text-sm leading-relaxed text-vanilla/75">
                    {project.highlight}
                  </p>
                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full bg-copper px-4 py-2 text-xs font-medium text-vanilla transition-colors hover:bg-vanilla hover:text-ink"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    View repository
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ProjectDetail;
