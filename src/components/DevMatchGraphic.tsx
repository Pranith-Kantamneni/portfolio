import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  BrainCircuit,
  Binary,
  Layers,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  Sliders,
  Cpu,
  ArrowRight
} from "lucide-react";

interface Candidate {
  id: string;
  name: string;
  role: string;
  matchScore: number;
  skills: string[];
  overlap: string[];
  metrics: {
    skillFit: number;
    availability: number;
    experience: number;
  };
}

const candidates: Candidate[] = [
  {
    id: "c1",
    name: "Aarav Sharma",
    role: "Backend & Cloud Engineer",
    matchScore: 96,
    skills: ["FastAPI", "PostgreSQL", "Docker", "Redis", "Kafka"],
    overlap: ["FastAPI", "PostgreSQL", "Docker"],
    metrics: { skillFit: 98, availability: 95, experience: 92 },
  },
  {
    id: "c2",
    name: "Sneha Patel",
    role: "ML & Data Engineer",
    matchScore: 89,
    skills: ["Python", "PyTorch", "SQLAlchemy", "ChromaDB", "Pandas"],
    overlap: ["Python", "SQLAlchemy"],
    metrics: { skillFit: 88, availability: 90, experience: 86 },
  },
  {
    id: "c3",
    name: "Rohan Verma",
    role: "Full-Stack Developer",
    matchScore: 81,
    skills: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Tailwind"],
    overlap: ["FastAPI", "PostgreSQL"],
    metrics: { skillFit: 80, availability: 85, experience: 79 },
  },
];

const pipelineSteps = [
  {
    id: "ingest",
    icon: Users,
    title: "User Profile Ingestion",
    detail: "FastAPI REST endpoint accepts skills, role preference & project goals",
    tech: "Pydantic + JWT",
    tag: "Step 01",
  },
  {
    id: "vectorize",
    icon: Binary,
    title: "Skill Vectorization",
    detail: "Transforms categorized tech skills into normalized multi-dimensional sparse/dense vectors",
    tech: "NumPy Vectorizer",
    tag: "Step 02",
  },
  {
    id: "similarity",
    icon: BrainCircuit,
    title: "Cosine Similarity Matrix",
    detail: "Computes dot-product cosine distances across candidate teammate vector spaces",
    tech: "Cosine Similarity (0.0 - 1.0)",
    tag: "Step 03",
  },
  {
    id: "ranking",
    icon: Sparkles,
    title: "Ranked Teammate Pool",
    detail: "Filters by availability & timezone, returns ordered candidate list with score breakdowns",
    tech: "PostgreSQL + SQLAlchemy",
    tag: "Step 04",
  },
];

export const DevMatchGraphic = () => {
  const [activeTab, setActiveTab] = useState<"pipeline" | "simulator">("simulator");
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate>(candidates[0]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = () => {
    setIsSimulating(true);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < pipelineSteps.length) {
        setActiveStep(step);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 450);
  };

  return (
    <div className="w-full bg-charcoal rounded-2xl border border-border shadow-2xl overflow-hidden flex flex-col">
      {/* Visual Header / Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-background/70 px-3 py-3 sm:gap-3 sm:px-5 sm:py-3.5">
        <div className="flex items-center space-x-2.5">
          <div className="flex space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>
          <span className="hidden rounded bg-charcoal border border-border/40 px-2 py-0.5 font-mono text-xs text-muted-foreground sm:inline">
            devmatch::vector_engine.py
          </span>
          <span className="hidden rounded border border-ink/15 bg-ink/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-foreground/50 lg:inline">
            illustrative ui
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex w-full items-center space-x-1 rounded-lg border border-border/40 bg-charcoal/80 p-1 sm:w-auto">
          <button
            onClick={() => setActiveTab("simulator")}
            className={`flex flex-1 items-center justify-center rounded px-2.5 py-1 text-[11px] font-medium transition-all sm:flex-none sm:px-3 sm:text-xs ${
              activeTab === "simulator"
                ? "bg-accent text-accent-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className="flex items-center space-x-1.5 whitespace-nowrap">
              <Sliders className="w-3 h-3 shrink-0" />
              <span className="sm:hidden">Matching</span>
              <span className="hidden sm:inline">Matching Matrix</span>
            </span>
          </button>
          <button
            onClick={() => setActiveTab("pipeline")}
            className={`flex flex-1 items-center justify-center rounded px-2.5 py-1 text-[11px] font-medium transition-all sm:flex-none sm:px-3 sm:text-xs ${
              activeTab === "pipeline"
                ? "bg-accent text-accent-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className="flex items-center space-x-1.5 whitespace-nowrap">
              <Layers className="w-3 h-3 shrink-0" />
              <span className="sm:hidden">Architecture</span>
              <span className="hidden sm:inline">Architecture Pipeline</span>
            </span>
          </button>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex min-h-[360px] flex-col justify-between p-4 sm:p-6">
        <AnimatePresence mode="wait">
          {activeTab === "simulator" ? (
            <motion.div
              key="simulator"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* Candidate Selector */}
              <div>
                <div className="mb-2.5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs">
                    Query: Target Project Team (FastAPI, PostgreSQL, ML)
                  </span>
                  <span className="font-mono text-[10px] text-accent sm:text-xs">Cosine Sim Matrix</span>
                </div>
                <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-3">
                  {candidates.map((c) => {
                    const isSelected = selectedCandidate.id === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCandidate(c)}
                        className={`text-left p-2.5 rounded-xl border transition-all ${
                          isSelected
                            ? "bg-accent/15 border-accent text-foreground shadow-md shadow-accent/10"
                            : "bg-background/40 border-border/60 text-muted-foreground hover:border-border hover:bg-charcoal/60"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-xs font-bold truncate text-foreground">{c.name}</p>
                          <span
                            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                              isSelected
                                ? "bg-accent text-accent-foreground"
                                : "bg-charcoal text-muted-foreground"
                            }`}
                          >
                            {c.matchScore}%
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground truncate">{c.role}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Candidate Breakdown Card */}
              <div className="p-4 rounded-xl bg-background/60 border border-border/80 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/40">
                  <div>
                    <h5 className="text-sm font-bold text-foreground flex items-center space-x-2">
                      <span>{selectedCandidate.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent font-medium">
                        {selectedCandidate.role}
                      </span>
                    </h5>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Vector Similarity Score:{" "}
                      <span className="text-accent font-mono font-bold">
                        {(selectedCandidate.matchScore / 100).toFixed(3)}
                      </span>{" "}
                      (Top Tier Match)
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-accent font-mono">
                      {selectedCandidate.matchScore}%
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Match Compatibility
                    </div>
                  </div>
                </div>

                {/* Score Breakdown Progress Bars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <div className="flex justify-between text-muted-foreground mb-1">
                      <span>Skill Overlap</span>
                      <span className="font-mono text-foreground">{selectedCandidate.metrics.skillFit}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-charcoal rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedCandidate.metrics.skillFit}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-accent rounded-full"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-muted-foreground mb-1">
                      <span>Availability</span>
                      <span className="font-mono text-foreground">{selectedCandidate.metrics.availability}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-charcoal rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedCandidate.metrics.availability}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-accent/80 rounded-full"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-muted-foreground mb-1">
                      <span>Experience Fit</span>
                      <span className="font-mono text-foreground">{selectedCandidate.metrics.experience}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-charcoal rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedCandidate.metrics.experience}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-accent/60 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Matched Skill Tags */}
                <div className="pt-1">
                  <span className="text-[11px] text-muted-foreground block mb-2">
                    Active Vector Overlap Tokens:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCandidate.overlap.map((skill, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded text-[11px] font-medium bg-accent/20 text-accent border border-accent/40"
                      >
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>{skill}</span>
                      </span>
                    ))}
                    {selectedCandidate.skills
                      .filter((s) => !selectedCandidate.overlap.includes(s))
                      .map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-charcoal text-muted-foreground border border-border/40"
                        >
                          {skill}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="pipeline"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Interactive Matching Pipeline
                </span>
                <button
                  onClick={runSimulation}
                  disabled={isSimulating}
                  className="inline-flex items-center space-x-1.5 px-3 py-1 rounded text-xs font-medium bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30 transition-all disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${isSimulating ? "animate-spin" : ""}`} />
                  <span>{isSimulating ? "Processing..." : "Simulate Flow"}</span>
                </button>
              </div>

              {/* Pipeline Nodes List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pipelineSteps.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = activeStep === idx;
                  return (
                    <div
                      key={step.id}
                      onClick={() => setActiveStep(idx)}
                      className={`cursor-pointer p-3.5 rounded-xl border transition-all ${
                        isActive
                          ? "bg-accent/15 border-accent shadow-md shadow-accent/10"
                          : "bg-background/40 border-border/60 hover:border-border hover:bg-charcoal/50"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div
                            className={`p-1.5 rounded-lg ${
                              isActive ? "bg-accent text-accent-foreground" : "bg-charcoal text-accent"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-bold text-foreground">{step.title}</span>
                        </div>
                        <span className="text-[10px] font-mono text-accent font-semibold">
                          {step.tag}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                        {step.detail}
                      </p>
                      <div className="flex items-center justify-between pt-1 border-t border-border/30">
                        <span className="text-[10px] font-mono text-accent/80 font-medium">
                          {step.tech}
                        </span>
                        {idx < pipelineSteps.length - 1 && (
                          <ArrowRight className="w-3 h-3 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live Architecture Status Bar */}
        <div className="mt-4 pt-3 border-t border-border/50 flex flex-wrap items-center justify-between text-[11px] text-muted-foreground gap-2 font-mono">
          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>FastAPI REST</span>
            </span>
            <span>•</span>
            <span>SQLAlchemy ORM</span>
          </div>
          <div className="flex items-center space-x-2 text-accent">
            <Cpu className="w-3 h-3" />
            <span>Skill similarity · ranked candidates</span>
          </div>
        </div>
      </div>
    </div>
  );
};
