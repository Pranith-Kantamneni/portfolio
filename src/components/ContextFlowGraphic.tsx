import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Scissors,
  Database,
  Search,
  Sparkles,
  Bot,
  Zap,
  Play
} from "lucide-react";

interface QuerySimulation {
  id: string;
  query: string;
  category: string;
  topKChunks: {
    id: string;
    doc: string;
    score: number;
    snippet: string;
  }[];
  generatedAnswer: string;
}

const simulations: QuerySimulation[] = [
  {
    id: "q1",
    query: "How does JWT authentication & token rotation work in the API?",
    category: "Security & Auth",
    topKChunks: [
      {
        id: "chunk_412",
        doc: "auth_service_v2.md",
        score: 0.942,
        snippet:
          "FastAPI issues short-lived JWT access tokens (15 min) signed with HS256 and secure refresh tokens stored in Redis with revocation checks.",
      },
      {
        id: "chunk_415",
        doc: "api_gateway_security.pdf",
        score: 0.887,
        snippet:
          "Incoming requests validate the Bearer token header via HTTPBearer dependency, decoding user_id and scopes prior to routing.",
      },
    ],
    generatedAnswer:
      "ContextFlow verifies access tokens on every request via FastAPI's security dependencies. Short-lived access tokens expire in 15 minutes, while refresh tokens enable seamless token rotation with automatic revocation in Redis.",
  },
  {
    id: "q2",
    query: "What is the chunking and embedding configuration in ChromaDB?",
    category: "RAG Architecture",
    topKChunks: [
      {
        id: "chunk_108",
        doc: "rag_pipeline_specs.md",
        score: 0.965,
        snippet:
          "Documents are split into overlapping text chunks before embedding so that context is preserved across chunk boundaries.",
      },
      {
        id: "chunk_111",
        doc: "vector_store_schema.json",
        score: 0.914,
        snippet:
          "Sentence Transformers encode text chunks into semantic vectors, which are stored and searched in ChromaDB.",
      },
    ],
    generatedAnswer:
      "Documents are split into overlapping chunks, encoded with Sentence Transformers and stored in ChromaDB. Similar chunks are retrieved before Gemini generates the answer.",
  },
  {
    id: "q3",
    query: "How are hallucinated answers prevented during retrieval?",
    category: "Context Grounding",
    topKChunks: [
      {
        id: "chunk_58",
        doc: "llm_grounding_prompt.txt",
        score: 0.951,
        snippet:
          "System prompt instructs Gemini to strictly answer based solely on provided context chunks. If confidence is below threshold, it returns a graceful fallback.",
      },
      {
        id: "chunk_62",
        doc: "evaluation_metrics.md",
        score: 0.893,
        snippet:
          "A similarity threshold filters weak matches; queries with no qualifying chunks trigger an 'information not present in the documents' response.",
      },
    ],
    generatedAnswer:
      "Answers are grounded by constraining Gemini to the retrieved document chunks, with an explicit fallback when the documents do not contain relevant context.",
  },
];

const ragPipelineSteps = [
  {
    id: "doc",
    icon: FileText,
    title: "Document Ingestion",
    detail: "Parses PDF, DOCX and TXT files into clean text",
    metric: "Multi-format",
  },
  {
    id: "chunk",
    icon: Scissors,
    title: "Semantic Chunking",
    detail: "Splits text into overlapping, context-preserving chunks",
    metric: "Chunking",
  },
  {
    id: "embed",
    icon: Zap,
    title: "Sentence Embeddings",
    detail: "Sentence Transformers encode chunks into semantic vectors",
    metric: "Embeddings",
  },
  {
    id: "chroma",
    icon: Database,
    title: "ChromaDB Store",
    detail: "Vector collection for similarity search over chunks",
    metric: "Vector store",
  },
  {
    id: "retrieve",
    icon: Search,
    title: "Top-K Retrieval",
    detail: "Semantic similarity query returns the most relevant chunks",
    metric: "Top-k",
  },
  {
    id: "synthesize",
    icon: Bot,
    title: "Gemini Synthesis",
    detail: "Context-grounded response generation with citations",
    metric: "Grounded",
  },
];

export const ContextFlowGraphic = () => {
  const [activeTab, setActiveTab] = useState<"simulator" | "pipeline">("simulator");
  const [selectedSim, setSelectedSim] = useState<QuerySimulation>(simulations[0]);
  const [isRunningQuery, setIsRunningQuery] = useState(false);

  const handleSelectQuery = (sim: QuerySimulation) => {
    setIsRunningQuery(true);
    setSelectedSim(sim);
    setTimeout(() => {
      setIsRunningQuery(false);
    }, 350);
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
            contextflow::rag_retriever.py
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
              <Sparkles className="w-3 h-3 shrink-0" />
              <span className="sm:hidden">Query Flow</span>
              <span className="hidden sm:inline">Sample Query Flow</span>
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
              <Database className="w-3 h-3 shrink-0" />
              <span className="sm:hidden">Architecture</span>
              <span className="hidden sm:inline">RAG Architecture</span>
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
              className="space-y-4"
            >
              {/* Query Pill Selector */}
              <div>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">
                  Select Query to Test Retrieval:
                </span>
                <div className="flex flex-wrap gap-2">
                  {simulations.map((sim) => {
                    const isSelected = selectedSim.id === sim.id;
                    return (
                      <button
                        key={sim.id}
                        onClick={() => handleSelectQuery(sim)}
                        className={`text-left px-3 py-1.5 rounded-lg border text-xs transition-all flex items-center space-x-2 ${
                          isSelected
                            ? "bg-accent/20 border-accent text-foreground shadow-sm"
                            : "bg-background/50 border-border/60 text-muted-foreground hover:border-border hover:bg-charcoal/60"
                        }`}
                      >
                        <Play className={`w-2.5 h-2.5 ${isSelected ? "text-accent fill-accent" : "text-muted-foreground"}`} />
                        <span className="line-clamp-2 max-w-full text-left">{sim.query}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Query & Answer Flow Card */}
              <div className="p-4 rounded-xl bg-background/60 border border-border/80 space-y-3.5">
                {/* Query Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border/40">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent/15 text-accent font-semibold">
                      USER QUERY
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      "{selectedSim.query}"
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-accent">
                    Top-k retrieval
                  </span>
                </div>

                {/* Retrieved Context Chunks */}
                <div>
                  <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <span className="flex items-center space-x-1.5 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
                      <Search className="w-3 h-3 shrink-0 text-accent" />
                      <span>ChromaDB Top-K Retrieved Chunks (K=2)</span>
                    </span>
                    <span className="font-mono text-[10px] font-medium text-accent">Cosine similarity</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedSim.topKChunks.map((chunk) => (
                      <div
                        key={chunk.id}
                        className="p-2.5 rounded-lg bg-charcoal/60 border border-border/50 text-[11px] space-y-1"
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-mono text-foreground font-semibold flex items-center space-x-1">
                            <FileText className="w-2.5 h-2.5 text-accent" />
                            <span>{chunk.doc}</span>
                          </span>
                          <span className="font-mono text-accent font-bold px-1.5 py-0.2 rounded bg-accent/15">
                            {(chunk.score * 100).toFixed(1)}% Sim
                          </span>
                        </div>
                        <p className="text-muted-foreground line-clamp-2 leading-relaxed">
                          {chunk.snippet}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gemini Synthesized Answer */}
                <div className="p-3 rounded-lg bg-accent/10 border border-accent/30 space-y-1">
                  <div className="flex items-center space-x-2 text-accent font-semibold text-xs">
                    <Bot className="w-3.5 h-3.5" />
                    <span>Gemini Synthesized Answer (Grounded)</span>
                  </div>
                  <p className="text-xs text-foreground/90 leading-relaxed">
                    {isRunningQuery ? (
                      <span className="animate-pulse text-muted-foreground">Synthesizing context from ChromaDB embeddings...</span>
                    ) : (
                      selectedSim.generatedAnswer
                    )}
                  </p>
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
                  End-to-End RAG Pipeline Architecture
                </span>
                <span className="text-[10px] font-mono text-accent px-2 py-0.5 rounded bg-accent/15">
                  Semantic Graph Flow
                </span>
              </div>

              {/* 6 Stage Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {ragPipelineSteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.id}
                      className="p-3 rounded-xl bg-background/50 border border-border/60 hover:border-accent/50 hover:bg-charcoal/50 transition-all space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="p-1.5 rounded-lg bg-accent/15 text-accent">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground">
                          0{idx + 1}
                        </span>
                      </div>
                      <h6 className="text-xs font-bold text-foreground">{step.title}</h6>
                      <p className="text-[11px] text-muted-foreground leading-snug">
                        {step.detail}
                      </p>
                      <div className="pt-1">
                        <span className="inline-block text-[10px] font-mono text-accent bg-charcoal px-1.5 py-0.5 rounded border border-border/30">
                          {step.metric}
                        </span>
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
              <span className="w-2 h-2 rounded-full bg-accent/60 animate-pulse" />
              <span>ChromaDB vector store</span>
            </span>
            <span>•</span>
            <span>Gemini API</span>
          </div>
          <div className="flex items-center space-x-2 text-accent">
            <Zap className="w-3 h-3" />
            <span>Semantic retrieval · grounded answers</span>
          </div>
        </div>
      </div>
    </div>
  );
};
