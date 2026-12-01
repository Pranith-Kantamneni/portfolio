import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skills } from "../data";

type Category = {
  id: string;
  title: string;
  icon: LucideIcon;
  note: string;
  items: string[];
};

const categories: Category[] = [
  {
    id: "languages",
    title: "Languages",
    icon: Code2,
    note: "The languages every project here is written in.",
    items: skills.languages,
  },
  {
    id: "backend",
    title: "Backend engineering",
    icon: Server,
    note: "Services, contracts and the plumbing behind the product.",
    items: skills.backend,
  },
  {
    id: "databases",
    title: "Databases",
    icon: Database,
    note: "Relational storage, schemas and query design.",
    items: skills.databases,
  },
  {
    id: "ai",
    title: "AI / Machine learning",
    icon: BrainCircuit,
    note: "From classical models to retrieval-augmented generation.",
    items: skills.aiMl,
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    icon: Wrench,
    note: "What I use to build, test and ship.",
    items: skills.tools,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const Skills = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const category = categories[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = categories.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = active === last ? 0 : active + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = active === 0 ? last : active - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    }
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease }}
      className="surface-card overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
        {/* Category rail — horizontal on phones, vertical from large screens */}
        <div className="min-w-0 border-b border-foreground/10 p-2.5 sm:p-3 lg:border-b-0 lg:border-r lg:p-4">
          <div
            role="tablist"
            aria-label="Skill categories"
            onKeyDown={onKeyDown}
            className="no-scrollbar flex min-w-0 gap-2 overflow-x-auto pb-0.5 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {categories.map((item, index) => {
              const selected = index === active;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`skill-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={
                    selected ? `skill-panel-${item.id}` : undefined
                  }
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className={`group flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors lg:w-full lg:gap-3 lg:px-3.5 ${
                    selected
                      ? "bg-ink text-vanilla"
                      : "text-foreground/60 hover:bg-foreground/[0.05] hover:text-foreground"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      selected ? "text-copper" : "text-foreground/35"
                    }`}
                  />
                  <span className="whitespace-nowrap text-[13px] font-medium tracking-tight lg:text-sm">
                    {item.title}
                  </span>
                  <span
                    className={`ml-auto hidden font-mono text-[10px] lg:block ${
                      selected ? "text-vanilla/50" : "text-foreground/30"
                    }`}
                  >
                    {String(item.items.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active panel */}
        <div className="relative min-h-[220px] min-w-0 p-5 sm:min-h-[240px] sm:p-7">
          <span
            className="pointer-events-none absolute right-3 top-1 hidden select-none font-display text-[7rem] leading-none tracking-tighter text-foreground/[0.045] sm:block"
            aria-hidden="true"
          >
            {String(active + 1).padStart(2, "0")}
          </span>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={category.id}
              id={`skill-panel-${category.id}`}
              role="tabpanel"
              aria-labelledby={`skill-tab-${category.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease }}
              className="relative flex h-full flex-col"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-foreground/10 pb-3">
                <h4 className="font-display text-lg tracking-tight text-foreground sm:text-xl">
                  {category.title}
                </h4>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/35">
                  {category.items.length} tools
                </span>
              </div>

              <p className="mt-3 max-w-md text-xs leading-relaxed text-foreground/50 sm:text-sm">
                {category.note}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.items.map((item, index) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: index * 0.035,
                      ease,
                    }}
                    whileHover={{ y: -2 }}
                    className="cursor-default rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-1.5 text-xs text-foreground/70 transition-colors hover:border-accent/50 hover:bg-accent/[0.06] hover:text-foreground sm:text-sm"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>

              <div className="mt-auto flex items-start gap-2 pt-6 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-foreground/30 sm:tracking-[0.22em]">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                <span>Shipped &amp; coursework projects</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
