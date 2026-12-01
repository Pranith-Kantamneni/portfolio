/**
 * Curated project catalogue.
 *
 * Every figure here is either supplied by the project owner or verified in the
 * linked repository. Nothing is estimated or invented.
 */

export type ProjectKey =
  | "raftkv"
  | "contextflow"
  | "devmatch"
  | "cicids"
  | "forestfire"
  | "vitadata";

export type ProjectResult = {
  label: string;
  value: string;
  note?: string;
};

export type Project = {
  id: string;
  key: ProjectKey;
  name: string;
  tagline: string;
  category: string;
  discipline: string;
  featured: boolean;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  implementation: string[];
  techStack: string[];
  signals: string[];
  results: ProjectResult[];
  highlight: string;
  github?: string;
  context?: string;
};

export const projects: Project[] = [
  {
    id: "raftkv",
    key: "raftkv",
    name: "RaftKV",
    tagline: "Distributed Key-Value Store",
    category: "Distributed Systems · Backend Engineering",
    discipline: "distributed",
    featured: true,
    description:
      "A full-stack distributed key-value storage system built around the Raft consensus algorithm, with leader election, node coordination, failure simulation and live cluster monitoring.",
    problem:
      "A key-value store spread across several nodes only stays correct if the nodes agree on who leads and what state has been committed — including when one of them fails.",
    solution:
      "RaftKV implements Raft leader election and term management across a multi-node cluster, exposes a controller API for cluster operations, supports node failure simulation, and surfaces cluster state through a React monitoring dashboard with Prometheus metrics.",
    features: [
      "Raft consensus algorithm implementation",
      "Leader election and term management",
      "Multi-node distributed architecture",
      "Node failure simulation",
      "Interactive monitoring dashboard",
      "Controller API for cluster management",
      "Prometheus monitoring integration",
    ],
    implementation: [
      "Raft leader election with term tracking across the node cluster",
      "Docker and Docker Compose for reproducible multi-node environments",
      "Controller API for inspecting and managing cluster state",
      "Prometheus instrumentation for cluster monitoring",
      "React frontend with seven dashboard routes",
      "Backend and frontend test suites covering core behaviour",
    ],
    techStack: ["Python", "Distributed Systems", "Docker", "Docker Compose", "Prometheus", "React"],
    signals: ["3 / 3 nodes online", "Leader n1 · term 1", "16 + 16 tests passed"],
    results: [
      { label: "Nodes online during testing", value: "3 / 3" },
      { label: "Leader elected", value: "n1 · term 1" },
      { label: "Backend tests passed", value: "16" },
      { label: "Frontend tests passed", value: "16" },
      { label: "Dashboard routes returned HTTP 200", value: "7" },
      { label: "Production frontend build", value: "Completed" },
    ],
    highlight:
      "Demonstrates distributed systems, fault tolerance, system design and full-stack engineering.",
  },
  {
    id: "contextflow",
    key: "contextflow",
    name: "ContextFlow AI",
    tagline: "RAG-Based Document Intelligence",
    category: "Generative AI · Retrieval-Augmented Generation",
    discipline: "ai",
    featured: true,
    description:
      "An intelligent document question-answering system that retrieves relevant information from uploaded documents and generates context-aware, source-grounded responses with RAG.",
    problem:
      "Finding an answer inside a pile of documents is slow, and ungrounded generation can produce answers that are not supported by the source material.",
    solution:
      "Documents are ingested and extracted, split into chunks, embedded with Sentence Transformers and stored in ChromaDB. Queries retrieve semantically similar chunks and Gemini generates a response grounded in that retrieved context.",
    features: [
      "PDF, DOCX and TXT document ingestion and extraction",
      "Intelligent document chunking",
      "Sentence Transformer embeddings",
      "Semantic similarity retrieval",
      "ChromaDB vector storage",
      "Retrieval optimisation and top-k selection",
      "Context-aware, source-grounded response generation",
    ],
    implementation: [
      "FastAPI service for upload, query, document listing and reset endpoints",
      "Document loaders and text chunking utilities in the backend",
      "Sentence Transformers embeddings indexed in ChromaDB",
      "Top-k semantic retrieval before LLM generation",
      "Gemini API for context-grounded answers with source citations",
      "React interface for document upload and conversational queries",
    ],
    techStack: ["Python", "FastAPI", "React", "ChromaDB", "Sentence Transformers", "Gemini API"],
    signals: ["PDF · DOCX · TXT", "Sentence Transformers", "ChromaDB + Gemini"],
    results: [],
    highlight:
      "Demonstrates practical AI engineering, vector databases, embeddings, semantic search and RAG architecture.",
    github: "https://github.com/Pranith-Kantamneni/Contextflow-AI",
  },
  {
    id: "devmatch",
    key: "devmatch",
    name: "DevMatch",
    tagline: "Hackathon Team Matching Platform",
    category: "Full-Stack Development · Recommendation Systems",
    discipline: "backend",
    featured: true,
    description:
      "A platform that helps students find suitable hackathon teammates by matching applicants on technical skills, interests and project requirements.",
    problem:
      "Students often form hackathon teams from whoever happens to be nearby, which leaves needed skills missing and makes collaboration harder than it should be.",
    solution:
      "DevMatch combines JWT-authenticated student profiles, hackathon and team creation, and application management with skill-based similarity ranking so organisers and applicants can discover the right teammates — within a university or across universities.",
    features: [
      "User registration and JWT-based authentication",
      "Student profiles and skill management",
      "Hackathon and team creation",
      "Team application management",
      "Skill-based candidate ranking",
      "Similarity-based matching",
      "University-specific and cross-university matching",
      "Applicant discovery and filtering",
      "Team collaboration and messaging",
    ],
    implementation: [
      "FastAPI REST API with JWT-based authentication",
      "Relational schema managed with SQLAlchemy and Alembic migrations",
      "PostgreSQL for profiles, teams, hackathons and applications",
      "Skill representation and similarity-based candidate ranking",
      "Docker-based development environment",
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "JWT", "Docker"],
    signals: ["JWT authentication", "Skill-based ranking", "PostgreSQL schema"],
    results: [],
    highlight:
      "Demonstrates backend architecture, relational database design, authentication, API development and recommendation logic.",
    github: "https://github.com/Pranith-Kantamneni/Hack-Patner",
  },
  {
    id: "cicids",
    key: "cicids",
    name: "CICIDS 2018",
    tagline: "Network Intrusion Detection",
    category: "Machine Learning · Cybersecurity",
    discipline: "ml",
    featured: false,
    description:
      "A machine learning study that analyses network traffic patterns to distinguish normal traffic from potentially malicious activity using the CICIDS 2018 dataset.",
    problem:
      "Network intrusions hide inside large volumes of traffic, so detection depends on turning raw connection records into features that a classifier can separate.",
    solution:
      "The CICIDS 2018 dataset is cleaned and preprocessed, features are engineered, and several classifier families are trained and compared on the same classification task.",
    features: [
      "CICIDS 2018 dataset analysis",
      "Data cleaning and preprocessing",
      "Feature engineering",
      "Machine learning model training",
      "Model comparison and evaluation",
      "Classification of network traffic",
    ],
    implementation: [
      "Pandas and NumPy for dataset preparation",
      "Feature engineering on network traffic records",
      "Scikit-learn training and evaluation pipeline",
      "Comparative study of SVM, MLP, Random Forest and SGD classifier",
    ],
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    signals: ["4 models compared", "SVM performed best", "Binary traffic classification"],
    results: [
      {
        label: "Best performing model",
        value: "SVM",
        note: "Among SVM, MLP, Random Forest and SGD classifier. No published metric values.",
      },
    ],
    highlight:
      "Demonstrates machine learning fundamentals, classification, cybersecurity applications and model evaluation.",
  },
  {
    id: "forestfire",
    key: "forestfire",
    name: "Forest Fire Detection",
    tagline: "Deep Learning Research",
    category: "Deep Learning · Computer Vision · Research",
    discipline: "research",
    featured: false,
    description:
      "A research project applying transfer learning and MobileNetV2 to image-based forest fire detection, with custom dilated convolution layers for classification.",
    problem:
      "Detecting fire from images is a visual recognition problem where usable accuracy has to be reached without training a large convolutional network from scratch.",
    solution:
      "MobileNetV2 is used as a transfer-learning backbone, extended with custom dilated convolution layers, then trained and evaluated on an approximately 21,600-image fire detection dataset.",
    features: [
      "Image-based forest fire detection",
      "Transfer learning using MobileNetV2",
      "Custom dilated convolution layers",
      "Deep learning model training",
      "Image classification and evaluation",
    ],
    implementation: [
      "TensorFlow/Keras training pipeline",
      "MobileNetV2 pretrained backbone with custom dilated convolution layers",
      "Image classification and evaluation on a ~21,600 image dataset",
    ],
    techStack: ["Python", "TensorFlow/Keras", "MobileNetV2", "Deep Learning"],
    signals: ["MobileNetV2 transfer learning", "Dilated convolutions", "~21,600 images"],
    results: [
      { label: "Reported accuracy", value: "96.9%" },
      { label: "Reported precision", value: "99.8%" },
      { label: "Reported recall", value: "95.5%" },
      { label: "Dataset size", value: "~21,600 images" },
    ],
    highlight:
      "Demonstrates computer vision, transfer learning, deep learning architecture and applied research.",
  },
  {
    id: "vitadata",
    key: "vitadata",
    name: "VitaData",
    tagline: "Healthcare Hospital Recommendation",
    category: "Machine Learning · Healthcare",
    discipline: "healthcare",
    featured: false,
    description:
      "A healthcare-focused machine learning prototype developed during an internship that recommends suitable hospitals using patient-related and hospital-related attributes.",
    problem:
      "Choosing a hospital depends on several patient and hospital attributes at once, which makes a structured, data-driven recommendation useful.",
    solution:
      "Healthcare data is preprocessed and engineered into patient and hospital attributes, then used by a machine learning prototype to produce hospital recommendations.",
    features: [
      "Healthcare dataset preprocessing",
      "Feature engineering",
      "Patient and hospital attribute analysis",
      "Machine learning-based hospital recommendation",
      "Structured data handling",
    ],
    implementation: [
      "Pandas preprocessing and feature engineering on structured healthcare data",
      "Scikit-learn for the recommendation prototype",
      "PostgreSQL for structured data handling",
      "Developed as part of the VitaData machine learning internship",
    ],
    techStack: ["Python", "Pandas", "Scikit-learn", "PostgreSQL"],
    signals: ["Internship prototype", "Healthcare data", "Pandas + Scikit-learn"],
    results: [],
    highlight:
      "Demonstrates practical machine learning application in healthcare and industry experience.",
    context: "Internship project · May 2025 – July 2025",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const additionalProjects = projects.filter((project) => !project.featured);
