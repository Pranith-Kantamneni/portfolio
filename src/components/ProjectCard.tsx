import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, GitBranch } from "lucide-react";
import type { Project } from "../projects";
import { ContextFlowGraphic } from "./ContextFlowGraphic";
import { DevMatchGraphic } from "./DevMatchGraphic";
import { ProjectDiagram } from "./ProjectDiagram";
import { Tilt } from "./Tilt";

const disciplineTone: Record<string, string> = {
  distributed: "border-copper/30 bg-copper/10 text-copper",
  ai: "border-pink/30 bg-pink/10 text-copper",
  backend: "border-sage/30 bg-sage/10 text-sage",
  ml: "border-tan/30 bg-tan/20 text-copper",
  research: "border-mint/30 bg-mint/10 text-copper",
  healthcare: "border-blush/40 bg-blush/25 text-copper",
};

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
};

/** The richer, project-specific interactive panels used by two featured cards. */
const FeaturedGraphic = ({ project }: { project: Project }) => {
  if (project.key === "contextflow") return <ContextFlowGraphic />;
  if (project.key === "devmatch") return <DevMatchGraphic />;
  return <ProjectDiagram variant={project.key} />;
};

const CardActions = ({ project, onOpen }: Pick<ProjectCardProps, "project" | "onOpen">) => (
  <div className="flex flex-wrap items-center gap-3">
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group/details inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-medium text-vanilla transition-colors hover:bg-copper"
      aria-label={`View details for ${project.name}`}
    >
      View details
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/details:translate-x-0.5 group-hover/details:-translate-y-0.5" />
    </button>
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer noopener"
        className="group/repo inline-flex items-center gap-2 text-xs text-foreground/60 transition-colors hover:text-copper"
      >
        <GitBranch className="h-3.5 w-3.5" />
        Source
        <ArrowUpRight className="h-3 w-3 transition-transform group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5" />
      </a>
    )}
  </div>
);

const StackBadges = ({ project, limit }: { project: Project; limit?: number }) => {
  const stack = limit ? project.techStack.slice(0, limit) : project.techStack;
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <span
          key={tech}
          className="rounded-md border border-foreground/10 bg-foreground/[0.03] px-2.5 py-1 text-[11px] text-foreground/65"
        >
          {tech}
        </span>
      ))}
      {limit && project.techStack.length > limit && (
        <span className="rounded-md border border-foreground/10 px-2.5 py-1 font-mono text-[11px] text-foreground/45">
          +{project.techStack.length - limit}
        </span>
      )}
    </div>
  );
};

const ProjectCard = ({ project, index, onOpen }: ProjectCardProps) => {
  const featured = project.featured;
  const mirrored = featured && index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: featured ? 0 : (index % 2) * 0.08 }}
      whileHover={{ y: -4 }}
      className={`surface-card group relative overflow-hidden transition-colors duration-500 hover:border-copper/30 ${
        featured ? "p-4 sm:p-8 lg:p-10" : "flex h-full flex-col p-4 sm:p-6"
      }`}
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgba(214, 181, 159, 0.4), transparent 70%)",
        }}
        aria-hidden="true"
      />

      {featured ? (
        <div className="relative grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-12">
          <div className={`space-y-5 sm:space-y-6 lg:col-span-5 ${mirrored ? "lg:order-2" : ""}`}>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] ${
                  disciplineTone[project.discipline] ?? disciplineTone.distributed
                }`}
              >
                {project.category}
              </span>
              <span className="rounded-full border border-ink/15 bg-ink px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-vanilla">
                Featured
              </span>
            </div>

            <div>
              <h4 className="font-display text-2xl tracking-tight text-foreground sm:text-4xl">
                {project.name}
              </h4>
              <p className="mt-1 text-sm text-copper sm:text-base">{project.tagline}</p>
            </div>

            <p className="text-sm leading-relaxed text-foreground/65 sm:text-base">
              {project.description}
            </p>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {project.signals.map((signal) => (
                <div
                  key={signal}
                  className="rounded-lg border border-foreground/[0.08] bg-foreground/[0.02] px-3 py-2 font-mono text-[11px] text-foreground/70"
                >
                  {signal}
                </div>
              ))}
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
                Core capabilities
              </span>
              <ul className="mt-3 space-y-2">
                {project.features.slice(0, 4).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs text-foreground/70 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/35">
                Stack
              </span>
              <div className="mt-3">
                <StackBadges project={project} />
              </div>
            </div>

            <CardActions project={project} onOpen={onOpen} />
          </div>

          <div className={`w-full lg:col-span-7 ${mirrored ? "lg:order-1" : ""}`}>
            <Tilt max={4}>
              <FeaturedGraphic project={project} />
            </Tilt>
          </div>
        </div>
      ) : (
        <div className="relative flex h-full flex-col">
          <div className="mb-5">
            <Tilt max={3}>
              <ProjectDiagram variant={project.key} compact />
            </Tilt>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                disciplineTone[project.discipline] ?? disciplineTone.ml
              }`}
            >
              {project.category}
            </span>
            {project.context && (
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-foreground/40">
                {project.context}
              </span>
            )}
          </div>

          <h4 className="mt-3 font-display text-2xl tracking-tight text-foreground">
            {project.name}
          </h4>
          <p className="mt-0.5 text-xs text-copper">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/65">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.signals.slice(0, 2).map((signal) => (
              <span
                key={signal}
                className="rounded-md border border-foreground/[0.08] bg-foreground/[0.02] px-2 py-1 font-mono text-[10px] text-foreground/60"
              >
                {signal}
              </span>
            ))}
          </div>

          <div className="mt-4">
            <StackBadges project={project} limit={4} />
          </div>

          <div className="mt-auto pt-5">
            <CardActions project={project} onOpen={onOpen} />
          </div>
        </div>
      )}
    </motion.article>
  );
};

export default ProjectCard;
