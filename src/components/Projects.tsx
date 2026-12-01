import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "../projects";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";

type Filter = {
  id: string;
  label: string;
  match: (project: Project) => boolean;
};

const filters: Filter[] = [
  { id: "all", label: "All work", match: () => true },
  {
    id: "distributed",
    label: "Distributed",
    match: (project) => project.discipline === "distributed",
  },
  {
    id: "ai",
    label: "AI & RAG",
    match: (project) => project.discipline === "ai",
  },
  {
    id: "backend",
    label: "Backend",
    match: (project) => project.discipline === "backend",
  },
  {
    id: "ml",
    label: "ML & Research",
    match: (project) =>
      project.discipline === "ml" || project.discipline === "research",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    match: (project) => project.discipline === "healthcare",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const GroupLabel = ({
  number,
  title,
  note,
}: {
  number: string;
  title: string;
  note: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, ease }}
    className="flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:gap-x-4"
  >
    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-copper">
      {number}
    </span>
    <h4 className="font-display text-lg tracking-tight text-foreground sm:text-2xl">
      {title}
    </h4>
    <span className="text-[11px] text-foreground/45 sm:text-xs">{note}</span>
    <span className="hidden h-px flex-1 bg-gradient-to-r from-foreground/15 to-transparent sm:block" />
  </motion.div>
);

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState("all");
  const closeDetail = useCallback(() => setSelected(null), []);

  const activeFilter = filters.find((item) => item.id === filter) ?? filters[0];

  const visible = useMemo(
    () => projects.filter(activeFilter.match),
    [activeFilter]
  );
  const visibleFeatured = useMemo(
    () => visible.filter((project) => project.featured),
    [visible]
  );
  const visibleAdditional = useMemo(
    () => visible.filter((project) => !project.featured),
    [visible]
  );

  const counts = useMemo(
    () =>
      Object.fromEntries(
        filters.map((item) => [
          item.id,
          projects.filter(item.match).length,
        ])
      ),
    []
  );

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* Filter rail */}
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
        {filters.map((item) => {
          const active = item.id === filter;
          return (
            <button
              key={item.id}
              type="button"
              onClick={(event) => {
                setFilter(item.id);
                setSelected(null);
                event.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                });
              }}
              aria-pressed={active}
              className={`group inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                active
                  ? "border-ink bg-ink text-vanilla"
                  : "border-foreground/15 bg-foreground/[0.02] text-foreground/60 hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              {item.label}
              <span
                className={`font-mono text-[10px] ${
                  active ? "text-vanilla/50" : "text-foreground/30"
                }`}
              >
                {String(counts[item.id] ?? 0).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      {visibleFeatured.length > 0 && (
        <div className="space-y-6 sm:space-y-7">
          <GroupLabel
            number="01"
            title="Featured work"
            note="Selected systems, in depth"
          />
          {visibleFeatured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={setSelected}
            />
          ))}
        </div>
      )}

      {visibleAdditional.length > 0 && (
        <div className="space-y-6 sm:space-y-7">
          <GroupLabel
            number="02"
            title="Additional work"
            note="Research, applied ML and industry prototypes"
          />
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {visibleAdditional.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={setSelected}
              />
            ))}
          </div>
        </div>
      )}

      {visible.length === 0 && (
        <p className="rounded-2xl border border-dashed border-foreground/15 px-5 py-10 text-center text-sm text-foreground/45">
          Nothing in this category yet.
        </p>
      )}

      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/30">
        Showing {visible.length} of {projects.length} projects
      </p>

      <ProjectDetail project={selected} onClose={closeDetail} />
    </div>
  );
};

export default Projects;
