import {
  Activity,
  ArrowRight,
  BrainCircuit,
  Database,
  FileText,
  Flame,
  HeartPulse,
  Image as ImageIcon,
  Layers,
  Network,
  Radar,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ProjectKey } from "../projects";

type NodeProps = {
  icon: LucideIcon;
  label: string;
  sub?: string;
  accent?: string;
};

const Node = ({ icon: Icon, label, sub, accent = "text-copper" }: NodeProps) => (
  <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-vanilla/10 bg-vanilla/[0.04] px-3 py-2.5">
    <Icon className={`h-4 w-4 shrink-0 ${accent}`} strokeWidth={1.7} />
    <div className="min-w-0">
      <p className="truncate text-[11px] font-medium text-vanilla/90">{label}</p>
      {sub && (
        <p className="truncate font-mono text-[9px] uppercase tracking-wider text-vanilla/40">
          {sub}
        </p>
      )}
    </div>
  </div>
);

const Flow = ({ nodes }: { nodes: NodeProps[] }) => (
  <div className="flex flex-wrap items-stretch gap-2">
    {nodes.map((node, index) => (
      <div key={node.label} className="flex min-w-[8rem] flex-1 items-center gap-2">
        <Node {...node} />
        {index < nodes.length - 1 && (
          <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-vanilla/30 sm:block" />
        )}
      </div>
    ))}
  </div>
);

const diagramLabels: Record<ProjectKey, string> = {
  raftkv: "raftkv / cluster",
  contextflow: "contextflow / rag_pipeline",
  devmatch: "devmatch / matching_engine",
  cicids: "cicids / classifier_benchmark",
  forestfire: "forest_fire / vision_lab",
  vitadata: "vitadata / recommender",
};

const DiagramContent = ({ variant, compact }: { variant: ProjectKey; compact: boolean }) => {
  switch (variant) {
    case "raftkv":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "n1", role: "Leader" },
              { id: "n2", role: "Follower" },
              { id: "n3", role: "Follower" },
            ].map((node, index) => (
              <div
                key={node.id}
                className={`rounded-xl border px-2.5 py-3 text-center ${
                  index === 0
                    ? "border-copper/50 bg-copper/15"
                    : "border-vanilla/10 bg-vanilla/[0.04]"
                }`}
              >
                <span
                  className={`mx-auto block h-1.5 w-1.5 rounded-full ${
                    index === 0 ? "bg-copper" : "bg-sage"
                  }`}
                />
                <p className="mt-2 font-mono text-xs text-vanilla">{node.id}</p>
                <p className="mt-0.5 text-[9px] uppercase tracking-wider text-vanilla/45">
                  {node.role}
                </p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[9px] font-mono uppercase tracking-widest text-vanilla/35">
            <Network className="h-3 w-3" /> raft consensus
          </div>
          <Flow
            nodes={[
              { icon: Server, label: "Controller API", sub: "cluster ops" },
              { icon: Activity, label: "Monitoring", sub: "dashboard" },
              { icon: Database, label: "Prometheus", sub: "metrics" },
            ]}
          />
          <p className="font-mono text-[10px] text-vanilla/45">
            Verified: 3/3 nodes online · leader n1, term 1
          </p>
        </div>
      );

    case "contextflow":
      return (
        <div className="space-y-3">
          <Flow
            nodes={[
              { icon: FileText, label: "Documents", sub: "PDF · DOCX · TXT", accent: "text-pink" },
              { icon: Layers, label: "Chunks", sub: "split text", accent: "text-pink" },
              { icon: Sparkles, label: "Embeddings", sub: "Sentence Transformers", accent: "text-pink" },
            ]}
          />
          <div className="flex items-center justify-center text-vanilla/30">
            <ArrowRight className="h-3.5 w-3.5 rotate-90" />
          </div>
          <Flow
            nodes={[
              { icon: Database, label: "ChromaDB", sub: "vector store", accent: "text-mint" },
              { icon: Radar, label: "Top-k retrieval", sub: "semantic match", accent: "text-mint" },
              { icon: BrainCircuit, label: "Gemini", sub: "grounded answer", accent: "text-mint" },
            ]}
          />
          {!compact && (
            <p className="font-mono text-[10px] text-vanilla/45">
              Answers are grounded in retrieved source chunks.
            </p>
          )}
        </div>
      );

    case "devmatch":
      return (
        <div className="space-y-3">
          <Flow
            nodes={[
              { icon: Users, label: "Profiles", sub: "skills & interests", accent: "text-sage" },
              { icon: Layers, label: "Skill vectors", sub: "representation", accent: "text-sage" },
              { icon: BrainCircuit, label: "Similarity", sub: "ranking", accent: "text-sage" },
              { icon: ShieldCheck, label: "Teams", sub: "JWT secured", accent: "text-sage" },
            ]}
          />
          {!compact && (
            <div className="rounded-xl border border-vanilla/10 bg-vanilla/[0.04] px-3 py-2.5 font-mono text-[10px] text-vanilla/50">
              PostgreSQL schema · university-specific and cross-university matching
            </div>
          )}
        </div>
      );

    case "cicids":
      return (
        <div className="space-y-3">
          <Flow
            nodes={[
              { icon: Network, label: "Traffic", sub: "CICIDS 2018", accent: "text-tan" },
              { icon: Layers, label: "Features", sub: "clean & engineer", accent: "text-tan" },
              { icon: ShieldCheck, label: "Classification", sub: "normal / attack", accent: "text-tan" },
            ]}
          />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {["SVM", "MLP", "Random Forest", "SGD"].map((model, index) => (
              <div
                key={model}
                className={`rounded-lg border px-2 py-2 text-center font-mono text-[10px] ${
                  index === 0
                    ? "border-tan/60 bg-tan/15 text-vanilla"
                    : "border-vanilla/10 bg-vanilla/[0.04] text-vanilla/50"
                }`}
              >
                {model}
              </div>
            ))}
          </div>
          <p className="font-mono text-[10px] text-vanilla/45">
            SVM achieved the best performance in the experiments.
          </p>
        </div>
      );

    case "forestfire":
      return (
        <div className="space-y-3">
          <Flow
            nodes={[
              { icon: ImageIcon, label: "Images", sub: "~21,600", accent: "text-mint" },
              { icon: BrainCircuit, label: "MobileNetV2", sub: "transfer learning", accent: "text-mint" },
              { icon: Layers, label: "Dilated conv", sub: "custom layers", accent: "text-mint" },
              { icon: Flame, label: "Fire / no fire", sub: "classification", accent: "text-mint" },
            ]}
          />
          <div className="flex flex-wrap gap-2">
            {[
              ["Accuracy", "96.9%"],
              ["Precision", "99.8%"],
              ["Recall", "95.5%"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-lg border border-mint/25 bg-mint/10 px-2.5 py-1.5"
              >
                <span className="font-mono text-[9px] uppercase tracking-wider text-vanilla/40">
                  {label}{" "}
                </span>
                <span className="font-mono text-xs text-vanilla">{value}</span>
              </div>
            ))}
          </div>
          {!compact && (
            <p className="font-mono text-[10px] text-vanilla/45">
              Reported research results · TensorFlow / Keras
            </p>
          )}
        </div>
      );

    case "vitadata":
      return (
        <div className="space-y-3">
          <Flow
            nodes={[
              { icon: HeartPulse, label: "Patient data", sub: "attributes", accent: "text-blush" },
              { icon: Database, label: "Hospital data", sub: "attributes", accent: "text-blush" },
              { icon: Layers, label: "Preprocessing", sub: "feature engineering", accent: "text-blush" },
            ]}
          />
          <div className="flex items-center justify-center text-vanilla/30">
            <ArrowRight className="h-3.5 w-3.5 rotate-90" />
          </div>
          <Flow
            nodes={[
              { icon: BrainCircuit, label: "ML model", sub: "Scikit-learn", accent: "text-pink" },
              { icon: HeartPulse, label: "Recommendation", sub: "suitable hospital", accent: "text-pink" },
            ]}
          />
          {!compact && (
            <p className="font-mono text-[10px] text-vanilla/45">
              Internship prototype · May – July 2025
            </p>
          )}
        </div>
      );
  }
};

type ProjectDiagramProps = {
  variant: ProjectKey;
  compact?: boolean;
};

/**
 * Project-specific architecture illustrations. These are diagrams, not
 * screenshots — no fabricated interface capture is presented as real.
 */
export const ProjectDiagram = ({ variant, compact = false }: ProjectDiagramProps) => (
  <div className="overflow-hidden rounded-2xl border border-ink/20 bg-ink text-vanilla shadow-[0_28px_60px_-44px_rgba(41,36,33,0.9)]">
    <div className="flex items-center justify-between gap-3 border-b border-vanilla/10 px-4 py-3">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-copper/80" />
        <span className="h-2 w-2 rounded-full bg-tan/70" />
        <span className="h-2 w-2 rounded-full bg-sage/70" />
      </div>
      <span className="truncate font-mono text-[9px] uppercase tracking-[0.2em] text-vanilla/40">
        {diagramLabels[variant]}
      </span>
      <span className="hidden font-mono text-[9px] text-vanilla/30 sm:block">diagram</span>
    </div>
    <div
      className={compact ? "p-4" : "p-5 sm:p-6"}
      style={{
        backgroundImage: "radial-gradient(rgba(241,231,221,0.07) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <DiagramContent variant={variant} compact={compact} />
    </div>
  </div>
);

export default ProjectDiagram;
