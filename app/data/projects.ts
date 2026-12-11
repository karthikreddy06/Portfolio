import type { Category } from "./categories";

export type Screenshot = {
  file: string;
  alt: string;
  caption: string;
};

type EvidenceLink = { label: string; url: string };

export type Project = {
  slug: string;
  name: string;
  subtitle?: string;
  description: string;
  repository: string;
  demo?: string;
  release?: EvidenceLink;
  categories: Category[];
  stack: string[];
  metrics: { value: string; label: string }[];
  screenshots: Screenshot[];
  sections: { heading: string; paragraphs: string[]; flow?: string[] }[];
  evidence?: EvidenceLink[];
};

const github = "https://github.com/karthikreddy06";
const agentguard = github + "/agentguard-ai";
const sentinel = github + "/SentinelX";
const olist = github + "/Business-Process-Optimization-Decision-Intelligence-System";
const knowledgeForge = github + "/KnowledgeForge-AI";

export const projects: Project[] = [
  {
    slug: "agentguard-ai",
    name: "AgentGuard AI",
    subtitle: "Evaluation-Driven Adaptive Routing and Reliability Platform for AI Agents",
    description: "A reliability gateway that validates agent responses, measures how routing policies recover from failures, and makes provider behavior visible in an LLMOps dashboard.",
    repository: agentguard,
    release: { label: "v1.0.0 release", url: agentguard + "/releases/tag/v1.0.0" },
    categories: ["AI Engineering", "Backend"],
    stack: ["Python", "FastAPI", "Pydantic", "SQLite", "Ollama", "Groq", "React", "TypeScript", "Docker", "Pytest", "Playwright"],
    metrics: [
      { value: "4", label: "LLMs across local and cloud providers" },
      { value: "7", label: "Routing policies" },
      { value: "60", label: "Benchmark tasks" },
      { value: "347", label: "Reproduced replay outcomes" },
      { value: "9", label: "Dashboard modules" },
      { value: "35", label: "API operations" },
      { value: "98", label: "Backend regression tests passed" },
      { value: "10", label: "Browser tests passed" },
    ],
    screenshots: [
      { file: "overview.webp", alt: "AgentGuard dashboard showing request activity, latency and failure summaries", caption: "Overview of the recorded workload and service health." },
      { file: "routing-flow.webp", alt: "AgentGuard routing trace showing model selection and recovery steps", caption: "Routing details show the selected model, attempted actions, and reasons for fallback." },
      { file: "policy-comparison.webp", alt: "AgentGuard policy comparison dashboard with separate evidence cohorts", caption: "Policy comparison keeps controlled replay and live-local results distinct." },
      { file: "evaluations.webp", alt: "AgentGuard evaluation module with a benchmark catalog and run controls", caption: "Evaluation catalog and run planner for pinned benchmarks." },
    ],
    sections: [
      {
        heading: "Problem and architecture",
        flow: ["React dashboard and CLI", "FastAPI gateway", "Validation and policy routing", "Ollama or Groq", "SQLite traces and offline scoring"],
        paragraphs: [
          "A provider can return well-formed JSON while choosing the wrong tool. A retry can also exhaust the remaining budget when several models share the same provider outage.",
          "The FastAPI gateway accepts inference and evaluation requests from a React dashboard or CLI. A shared dispatch layer checks capabilities and reserves quota in SQLite, then delegates to an HTTPX provider adapter. The gateway saves sanitized traces and routing decisions. A separate evaluation layer joins run evidence with pinned reference answers.",
        ],
      },
      {
        heading: "Model providers and routing",
        paragraphs: [
          "Ollama runs Llama 3.2 1B locally. Groq adapters support GPT-OSS 20B, GPT-OSS 120B, and the experimental Qwen 3.8 27B candidate. Local inference is the Docker default and cloud inference is opt-in.",
          "The seven policies are four fixed-model baselines, same-model retry, fixed-order fallback, and failure-aware adaptive routing. The adaptive controller uses typed failures, eligibility, and remaining budget. A provider-wide outage excludes other models on that provider. A local alternate is eligible only when the task permits it.",
        ],
      },
      {
        heading: "Evaluation and runtime validation",
        paragraphs: [
          "The 60-case benchmark combines 30 pinned BFCL cases with 30 original deterministic workflows. Family-based splits separate development and held-out tasks. Isolated workflow state and seeded faults make tool arguments, side effects, final state, and abstention measurable.",
          "At runtime, schemas and registered simulator handlers check request shape and allowed operations. Offline scoring compares tool choice, argument values, workflow state, and abstention against reference data. Keeping these checks separate prevents a valid response shape from counting as a correct outcome.",
        ],
      },
      {
        heading: "Observability",
        paragraphs: [
          "Nine dashboard modules cover overview, models, routing, evaluations, failures, policy comparison, traces, playground, and cost and quota. Traces retain timing, routing decisions, typed failures, and token metadata. Prompt and generation content are excluded from operational traces.",
          "Recorded experiments incurred ₹0 in actual provider expenditure. List-price equivalent cost is a separate estimate, and missing usage remains visible as unknown.",
        ],
      },
      {
        heading: "Testing, deployment, and security",
        paragraphs: [
          "The v1.0.0 Git tag includes Docker Compose deployment, a FastAPI API, a static nginx dashboard, GitHub Actions CI, and an MIT license for the project's own source. The release evidence records 98 backend regressions passing with two live tests deselected, 10 Docker browser tests passing, and 35 API operations exercised.",
          "The final Trivy scan reported zero OS-package findings across the API and dashboard images. Its scope is the scanned OS package inventory. Application dependencies and runtime security require separate assessment. The deployment is single-user and loopback-only, with authentication, tenant isolation, and abuse controls required before public hosting.",
        ],
      },
      {
        heading: "Results and research limitations",
        paragraphs: [
          "The cloud baseline measured 81 of 180 planned model-task pairs, leaving 99 pending. Reproduction matched all 347 scored replay outcomes. Adaptive routing tied fixed fallback on both the development trials (27/37) and held-out trials (22/32). Live-local recovery also tied at 2/3 development and 0/2 held-out.",
          "Controlled replay measures controller behavior under prescribed responses. The live cost pilot covered three development cases, so the cost reduction and success retention targets have insufficient supporting evidence. Broader paired live evaluation is needed to assess both targets.",
        ],
      },
    ],
  },
  {
    slug: "sentinelx",
    name: "SentinelX",
    subtitle: "Real-Time Fraud Detection and Intelligence",
    description: "A FastAPI fraud detection system that scores financial transactions and uses a transactional outbox to deliver durable events for asynchronous processing.",
    repository: sentinel,
    release: { label: "v1.0.2 release", url: sentinel + "/releases/tag/v1.0.2" },
    categories: ["Backend", "Machine Learning"],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redpanda", "Celery", "Redis", "Scikit-learn", "Docker", "GitHub Actions", "Pytest"],
    metrics: [
      { value: "10.28 → 41.42", label: "Ingestion requests/s in the reported load test" },
      { value: "102", label: "Automated tests reported passing" },
      { value: "11", label: "Deterministic risk rules" },
    ],
    screenshots: [
      { file: "dashboard.webp", alt: "SentinelX dashboard with transaction, risk, and alert summaries", caption: "Operations overview for the demo transaction stream." },
      { file: "risk-drawer.webp", alt: "SentinelX transaction detail drawer showing rule and model contributions", caption: "Transaction risk inspection with the scoring breakdown." },
      { file: "network.webp", alt: "SentinelX fraud analysis network graph with connected account nodes", caption: "The investigator’s view of transaction relationships." },
    ],
    sections: [
      {
        heading: "Problem and architecture",
        flow: ["FastAPI transaction ingest", "PostgreSQL and outbox", "Redpanda event stream", "Scoring and alerts"],
        paragraphs: [
          "Fraud teams need to ingest transaction bursts, detect suspicious patterns, and explain why a transaction was flagged. FastAPI writes each transaction and its outbox event in one PostgreSQL transaction. A publisher forwards events to Redpanda and a consumer handles asynchronous evaluation.",
          "Celery and Redis support background scoring and scheduled tasks. Redis also caches profiles and velocity features, with PostgreSQL used when the cache is unavailable. JWT authentication and role-based access control protect the analyst and investigator workflows.",
        ],
      },
      {
        heading: "Scoring and workflow",
        paragraphs: [
          "The scoring pipeline combines deterministic rules, Random Forest and Isolation Forest models trained on synthetic transactions, and graph signals from account relationships. The rule engine can provide a score when model artifacts are unavailable.",
          "The dashboard exposes rule triggers and model contributions in the transaction drawer. Analysts can triage alerts and review an investigation timeline.",
        ],
      },
      {
        heading: "Performance and testing",
        paragraphs: [
          "In the repository's Docker test of 100 requests at concurrency eight, synchronous scoring handled 10.28 requests/s and asynchronous ingestion handled 41.42 requests/s. Median request latency was 768.74 ms and 171.89 ms respectively, with 100 successful responses in each run.",
          "The asynchronous measurement covers ingestion acknowledgement and queues scoring for later. The repository reports 102 passing tests across API, scoring, streaming, database, and workflow paths. Docker Compose and GitHub Actions support local deployment and verification.",
        ],
      },
      {
        heading: "Limitations",
        paragraphs: [
          "Training and evaluation use synthetic transactions. On the held-out synthetic split, the hybrid blend achieved 0.4762 F1 and the ML-only model achieved 0.6667. Results are limited to that generated distribution.",
          "The benchmark used a single-node Docker setup. Concurrent ingest results do not measure end-to-end score completion or multi-node production capacity.",
        ],
      },
    ],
    evidence: [
      { label: "Load-test report", url: sentinel + "/blob/51e753b/docs/PERFORMANCE.md" },
      { label: "Model card", url: sentinel + "/blob/51e753b/docs/MODEL_CARD.md" },
    ],
  },
  {
    slug: "devagent",
    name: "DevAgent",
    subtitle: "AI-Assisted Software Maintenance",
    description: "A repository analysis and patch review workspace with hybrid code retrieval, explicit approval, and sandboxed verification for software maintenance.",
    repository: github + "/DevAgent",
    categories: ["AI Engineering", "Backend"],
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Redis", "arq", "React", "TypeScript", "Docker", "Ollama", "Pytest"],
    metrics: [
      { value: "Hybrid search", label: "AST, vector, and full-text retrieval" },
      { value: "Approval gate", label: "Review required before applying a patch" },
      { value: "Docker", label: "Isolated verification environment" },
    ],
    screenshots: [
      { file: "dashboard.webp", alt: "DevAgent control center with indexed repositories and recent task runs", caption: "Control center for repository indexing and maintenance tasks." },
      { file: "result.webp", alt: "DevAgent task view listing ranked repository evidence", caption: "Ranked evidence attached to a maintenance task." },
      { file: "prediction.webp", alt: "DevAgent task view with a no-confirmed-bug result and zero modified files", caption: "A documented task outcome with zero modified files." },
    ],
    sections: [
      {
        heading: "Problem and architecture",
        flow: ["Repository indexing", "Hybrid code retrieval", "Patch proposal", "Human approval", "Docker verification"],
        paragraphs: [
          "Maintenance proposals need a clear path from repository evidence to human review. DevAgent indexes Python AST chunks and combines pgvector similarity with PostgreSQL full-text search.",
          "The React workspace receives task updates via server-sent events. FastAPI stores tasks and approvals, and an arq worker backed by Redis handles queued work.",
        ],
      },
      {
        heading: "Implementation and boundaries",
        paragraphs: [
          "A state machine keeps proposals separate from approved changes. Proposed diffs are reviewed before application. Verification runs in an isolated Docker workspace and changes are kept on local Git branches.",
          "When evidence is insufficient, the workflow records a no-confirmed-bug result. The repository screenshot shows this result with zero modified files.",
        ],
      },
      {
        heading: "Testing and limitations",
        paragraphs: [
          "The repository includes unit tests for state transitions, retrieval, and proposal validation, plus integration tests for the Docker sandbox and workflow. Local operation requires a model provider, PostgreSQL, Redis, and Docker.",
          "The evidence demonstrates specific workflow and safety checks. It does not establish general patch correctness across repositories or languages.",
        ],
      },
    ],
    evidence: [{ label: "Architecture", url: github + "/DevAgent/blob/80d2249/docs/architecture/overview.md" }],
  },
  {
    slug: "business-process-optimization",
    name: "Business Process Optimization & Decision Intelligence System",
    description: "An Olist analytics application that links marketplace KPIs and delivery evidence to process recommendations and what-if scenarios.",
    repository: olist,
    categories: ["Data Analytics", "Full Stack"],
    stack: ["SQL", "SQLite", "FastAPI", "React", "TypeScript", "Pandas", "NumPy", "Recharts", "Pytest"],
    metrics: [
      { value: "99,441", label: "Olist orders reconciled" },
      { value: "30", label: "Analytical SQL queries" },
      { value: "14", label: "Application modules" },
      { value: "15", label: "API routes" },
      { value: "23", label: "Python tests reported passing" },
    ],
    screenshots: [
      { file: "overview.webp", alt: "Olist executive overview with marketplace KPIs and sales trends", caption: "Executive overview showing separately reconciled item sales and payments." },
      { file: "root-cause.webp", alt: "Olist root-cause dashboard comparing delivery and review cohorts", caption: "Delivery and customer review cohorts with regional filtering." },
    ],
    sections: [
      {
        heading: "Problem and architecture",
        flow: ["Nine Olist source CSVs", "Pandas import", "SQLite facts and summaries", "FastAPI metrics", "React dashboard and exports"],
        paragraphs: [
          "Marketplace reporting needs consistent definitions for order counts, item sales, payments, and late deliveries. Pandas imports nine public Olist CSVs into SQLite with indexed facts and materialized summaries. FastAPI exposes filtered aggregates to React and Recharts.",
          "The 14 modules cover KPIs, delivery performance, seller and customer analytics, recommendations, and scenario analysis. The app includes CSV and browser print-to-PDF reports, plus downloadable business analysis documentation covering requirements, process maps, traceability, and acceptance cases.",
        ],
      },
      {
        heading: "Implementation and results",
        paragraphs: [
          "Thirty SQL queries run against the imported source schema. The audit reconciled 99,441 orders and counted 6,534 late deliveries among 96,470 eligible deliveries using calendar dates. Category and seller sales use matching order lines, while payments cover whole matching orders.",
          "The FastAPI migration recorded 23 passing Python tests and 25 matching Express-to-FastAPI comparisons. Repository browser checks covered all 14 modules, filters, CSV and PDF output, and scenario calculation.",
        ],
      },
      {
        heading: "Limitations",
        paragraphs: [
          "Olist does not provide carrier routes, exception reasons, margins, or intervention outcomes. Late delivery and review scores show a descriptive association. Scenario outputs reflect assumptions, and the business documents are pending stakeholder sign-off.",
        ],
      },
    ],
    evidence: [
      { label: "Completion audit", url: olist + "/blob/0cbc3bc/documentation/completion-audit.md" },
      { label: "KPI dictionary", url: olist + "/blob/0cbc3bc/documentation/kpi-dictionary.md" },
    ],
  },
  {
    slug: "multi-document-rag-assistant",
    name: "Multi-Document RAG Assistant",
    description: "A multi-user document workspace for uploading, searching, and comparing sources, with retrieval scoped to each user's library.",
    repository: github + "/multi-document-rag-assistant",
    demo: "https://multi-document-rag-assistant-phi.vercel.app/",
    categories: ["AI Engineering", "Full Stack"],
    stack: ["Python", "FastAPI", "React", "TypeScript", "ChromaDB", "PostgreSQL", "pgvector", "Ollama", "Docker", "Pytest"],
    metrics: [
      { value: "Scoped search", label: "Authenticated user and document isolation" },
      { value: "Versioned ingestion", label: "Content-aware reprocessing" },
      { value: "Citations", label: "Source evidence attached to responses" },
    ],
    screenshots: [
      { file: "workspace.webp", alt: "Multi-Document RAG Assistant local chat workspace with ready and processing sample PDFs", caption: "Local workspace with two repository sample files attached and their indexing status visible." },
      { file: "signin.webp", alt: "Multi-Document RAG Assistant deployed sign-in screen", caption: "Public entry to the authenticated document workspace." },
    ],
    sections: [
      {
        heading: "Problem and architecture",
        paragraphs: [
          "Searching a shared document system requires evidence that stays within the signed-in user's library. FastAPI authenticates requests, processes uploads, and scopes retrieval. A React client exposes document and chat workflows.",
          "The repository includes local ChromaDB and Ollama support, plus a PostgreSQL and pgvector adapter. Ingestion tracks hashes and processing versions so changed extraction logic can trigger reprocessing.",
        ],
      },
      {
        heading: "Implementation and tests",
        paragraphs: [
          "The retrieval path handles broad and cross-document questions, collects cited chunks, and returns a grounded answer. The suite includes regressions for user isolation, upload and query flows, version-aware deduplication, and retrieval behavior.",
        ],
      },
      {
        heading: "Deployment and limitations",
        paragraphs: [
          "The public frontend opens at sign-in. Document and generation flows require an account and configured provider. Parsing and retrieval quality depend on document structure and available evidence, while persistent production storage depends on deployment configuration.",
        ],
      },
    ],
  },
  {
    slug: "skillmatch",
    name: "SkillMatch",
    subtitle: "Full-Stack Job Matching Platform",
    description: "A job discovery and hiring workflow connecting candidates and employers through skill matching, applications, messaging, and interviews.",
    repository: github + "/SkillMatch-Web",
    demo: "https://skillmatch-frontend-spk8.onrender.com/",
    categories: ["Backend", "Full Stack"],
    stack: ["Django", "Django REST Framework", "React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "JWT", "Leaflet"],
    metrics: [
      { value: "2 user roles", label: "Candidate and employer workflows" },
      { value: "Match scores", label: "Candidate skills compared with job requirements" },
      { value: "REST API", label: "Applications, profiles, and messaging" },
    ],
    screenshots: [
      { file: "landing.webp", alt: "SkillMatch deployed web interface for job discovery", caption: "Public landing page with illustrative match scores." },
    ],
    sections: [
      {
        heading: "Problem and architecture",
        paragraphs: [
          "Candidates need to find relevant jobs and track applications, while employers need to post roles and manage applicants. The React frontend communicates with Django REST Framework. Supabase provides PostgreSQL and authentication, with JWT-backed API requests.",
          "Candidate and employer dashboards expose role-specific actions. Leaflet provides map-based discovery. The deterministic matcher weights skills, experience, preferences, and location, and returns a breakdown for each score.",
        ],
      },
      {
        heading: "Implementation and deployment",
        paragraphs: [
          "The repository documents profiles, saved jobs, application status, messaging, and interview scheduling. The Render configuration defines the deployed frontend and backend services. The public landing page can be inspected directly.",
        ],
      },
      {
        heading: "Testing and limitations",
        paragraphs: [
          "Repository tests cover match scoring, authentication, permissions, and application status transitions. The portfolio verification covered the public page. Role-specific workflows require sign-in and configured data. Matching accuracy has no published benchmark.",
        ],
      },
    ],
  },
  {
    slug: "knowledgeforge-ai",
    name: "KnowledgeForge AI",
    subtitle: "Local Hybrid Search and Evidence-Backed Chat",
    description: "A CPU-first workspace for comparing retrieval strategies, inspecting citations, and evaluating document search against independently labeled evidence.",
    repository: knowledgeForge,
    categories: ["AI Engineering", "Backend"],
    stack: ["FastAPI", "PostgreSQL", "Qdrant", "BM25", "Sentence Transformers", "Ollama", "React", "TypeScript", "Docker"],
    metrics: [
      { value: "4", label: "Evaluated retrieval configurations" },
      { value: "48", label: "Independently labeled fixture questions" },
      { value: "192", label: "Top-5 retrieval cases" },
    ],
    screenshots: [
      { file: "overview.webp", alt: "KnowledgeForge overview with knowledge base activity and service status", caption: "The local workspace overview and connection status." },
      { file: "evaluation.webp", alt: "KnowledgeForge evaluation lab comparing four retrieval methods", caption: "Retrieval comparison with the frozen fixture and export controls." },
      { file: "citations.webp", alt: "KnowledgeForge chat showing a citation and an exact source excerpt", caption: "Answer inspection with source excerpts." },
    ],
    sections: [
      {
        heading: "Problem and architecture",
        paragraphs: [
          "Vector retrieval can miss exact identifiers, while keyword search can miss related concepts. KnowledgeForge combines MiniLM vectors in Qdrant, BM25, and reciprocal rank fusion. An optional CPU cross-encoder reranks a bounded candidate set.",
          "FastAPI coordinates ingestion and retrieval. PostgreSQL holds metadata, chunks, and active index generations. Ollama selects candidate excerpt IDs and the server validates those IDs before rendering quotations and citations.",
        ],
      },
      {
        heading: "Evaluation and results",
        paragraphs: [
          "The frozen fictional fixture includes 12 documents and 48 labeled questions. The Top-5 run measured 192 retrieval cases across four configurations. In that fixture, hybrid reranking reached 1.000 recall@5 at 150.75 ms mean retrieval time, compared with 0.976 recall@5 and 22.49 ms for hybrid retrieval alone.",
          "The repository reports 34 passing backend cases in its live suite and five passing Chrome checks. Compose packages the local workspace and reuses host Ollama.",
        ],
      },
      {
        heading: "Limitations",
        paragraphs: [
          "The small fictional benchmark leaves general retrieval quality open. Citation validation checks the reference and excerpt. Source authenticity and entailment still need human judgment, and scanned PDFs require OCR before upload.",
        ],
      },
    ],
    evidence: [{ label: "Evaluation methodology", url: knowledgeForge + "/blob/012442f/docs/EVALUATION.md" }],
  },
  {
    slug: "invoicepilot",
    name: "InvoicePilot",
    subtitle: "Conversational Invoicing and Payment Reconciliation",
    description: "A FastAPI invoicing assistant that prepares PayPal invoices through chat, tracks payment status, and follows up on overdue invoices.",
    repository: github + "/invoicepilot",
    categories: ["AI Engineering", "Backend", "Full Stack"],
    stack: ["Python", "FastAPI", "SQLite", "PayPal Invoicing API", "Tool Calling", "APScheduler", "Pytest"],
    metrics: [
      { value: "51", label: "Automated tests documented" },
      { value: "Sandbox", label: "PayPal invoice and payment workflow" },
      { value: "Reconciliation", label: "Payment status via webhooks and polling" },
    ],
    screenshots: [
      { file: "create.webp", alt: "InvoicePilot application showing conversational invoice creation", caption: "Chat-driven invoice preparation and the invoice dashboard." },
      { file: "paid.webp", alt: "InvoicePilot dashboard showing a paid PayPal sandbox invoice and reminder history", caption: "A settled sandbox invoice and its follow-up history." },
    ],
    sections: [
      {
        heading: "Problem and architecture",
        paragraphs: [
          "Freelancers spend time entering invoice details and checking whether clients have paid. FastAPI accepts chat requests and uses structured tool calls to prepare invoice actions. SQLite stores state and reminder history, while an APScheduler job selects overdue invoices.",
          "The PayPal adapter creates and sends invoices and dispatches reminders. Signed webhooks and a polling reconciliation path update payment status, and paid invoices are excluded from follow-ups.",
        ],
      },
      {
        heading: "Implementation and testing",
        paragraphs: [
          "The application requests explicit confirmation before sending invoices and cleans up the PayPal draft if sending fails. The repository documents 51 tests across agent behavior, SQLite state, mocked payment operations, and integration paths. Screenshots show the application and its sandbox lifecycle.",
        ],
      },
      {
        heading: "Limitations",
        paragraphs: [
          "The project is designed for a single freelancer and supports USD. Sandbox and simulated events demonstrate the workflow. Production payment volume and multi-merchant operation are outside the documented evaluation.",
        ],
      },
    ],
  },
];

export const additionalProjects = [
  { name: "Lumbar Spine Classifier", repo: "lumbar-spine-classifier", description: "PyTorch and EfficientNet training and inference pipeline for lumbar MRI classification." },
  { name: "EvidenceDesk", repo: "evidencedesk", description: "Atlassian Forge and Rovo prototype for evidence-linked Jira and Confluence control checks." },
  { name: "SkillMatch V3", repo: "SkillMatch-V3", description: "Android and Expo implementation for local job discovery." },
  { name: "TripTrack", repo: "TripTrack", description: "Travel planning application with FastAPI, React, and MongoDB." },
  { name: "AI Study Assistant", repo: "ai-study-assistant", description: "Study tools for summaries, flashcards, and quizzes." },
  { name: "Water Potability ML", repo: "water-potability-ml", description: "Scikit-learn classification experiments and a Streamlit interface." },
  { name: "Smart Classroom AI Exam Proctoring", repo: "Smart-Classroom-AI-Exam-Proctoring", description: "Offline computer vision prototype for exam monitoring." },
  { name: "Interactive Frontend Experience", repo: "mamitha", description: "Scroll-driven React experience with canvas effects." },
].map((project) => ({ ...project, url: github + "/" + project.repo }));
