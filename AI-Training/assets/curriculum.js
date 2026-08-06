/* ============================================================
   curriculum.js — single source of truth for tracks & stages.
   Everything else (nav, dashboard, pager, readiness) reads this.
   Loaded as a plain script so it works over file:// with no server.
   ============================================================ */

const CURRICULUM = {
  title: "AI-ready",
  subtitle: "Pick your target AI role, follow its track, become job-ready",

  tracks: [
    {
      id: "t0",
      name: "Foundations",
      emoji: "🧭",
      weeks: "~1 week",
      outcome: "Set up a working AI dev environment, make your first API calls, and decode any AI job post.",
      stages: [
        { id: "s00", title: "Orientation — what this role actually is", mins: 45 },
        { id: "s01", title: "Setup & your first API call", mins: 90 },
        { id: "s02", title: "Python for AI (the 20% you'll use daily)", mins: 180 }
      ]
    },
    {
      id: "t05",
      name: "Surrounding Engineering Foundations",
      emoji: "🧱",
      weeks: "~1 week",
      outcome: "Cover the unlisted expectations — data, APIs, Git, math, and how AI projects really run.",
      note: "Each stage opens with a 5-question skip-check. Skip what you already know.",
      stages: [
        { id: "s03", title: "Data & SQL essentials", mins: 150 },
        { id: "s04", title: "APIs, the web & systems basics", mins: 120 },
        { id: "s05", title: "Git, collaboration & engineering hygiene", mins: 90 },
        { id: "s06", title: "Just-enough math (visual, no pain)", mins: 120 },
        { id: "s07", title: "How AI projects actually run", mins: 90 }
      ]
    },
    {
      id: "t1",
      name: "Problem Framing & Solution Design",
      emoji: "🎯",
      weeks: "~4 days",
      outcome: "Turn a vague business ask into a scoped, scored, metric-defined solution brief.",
      stages: [
        { id: "s08", title: "Business problem → AI solution", mins: 120 },
        { id: "s09", title: "Use-case gallery: 20 worked solution designs", mins: 180 }
      ]
    },
    {
      id: "t2",
      name: "Machine Learning & Deep Learning Core",
      emoji: "📊",
      weeks: "~1.5 weeks",
      outcome: "Hold your own on the traditional-ML half of the JD, where GenAI-only candidates fail.",
      stages: [
        { id: "s10", title: "ML fundamentals", mins: 240 },
        { id: "s58", title: "Train, evaluate, predict — the full lifecycle", mins: 180 },
        { id: "s11", title: "Time series & streaming data", mins: 180 },
        { id: "s12", title: "Deep learning & transformers", mins: 240 }
      ]
    },
    {
      id: "t3",
      name: "Prompt Engineering",
      emoji: "⭐",
      weeks: "~1.5 weeks",
      outcome: "Write, version, test and cost-optimize production prompts — and use AI coding tools like a senior engineer.",
      stages: [
        { id: "s13", title: "How LLMs decode, and prompt anatomy", mins: 120 },
        { id: "s14", title: "Core prompting techniques", mins: 150 },
        { id: "s51", title: "Reasoning models — when thinking is the product", mins: 120 },
        { id: "s15", title: "Structured output & tool calling", mins: 150 },
        { id: "s16", title: "The prompt pattern library", mins: 120 },
        { id: "s17", title: "Optimization: cost, latency, caching, routing", mins: 150 },
        { id: "s18", title: "Prompt engineering for development", mins: 150 },
        { id: "s47", title: "Agent Skills — packaging expertise for the model", mins: 120 }
      ]
    },
    {
      id: "t3b",
      name: "Multimodal & Creative Generation",
      emoji: "🎬",
      weeks: "~1.5 weeks",
      outcome: "Prompt across every modality — and ship a complete AI-generated short film.",
      stages: [
        { id: "s19", title: "Multimodal foundations: how diffusion works", mins: 120 },
        { id: "s20", title: "Image prompt engineering", mins: 150 },
        { id: "s21", title: "Video prompt engineering", mins: 150 },
        { id: "s22", title: "🎬 AI movie creation, end to end", mins: 300 },
        { id: "s23", title: "Multimodal understanding (vision models)", mins: 120 },
        { id: "s54", title: "Realtime voice — agents you talk to", mins: 150 }
      ]
    },
    {
      id: "t4",
      name: "RAG & Agentic AI",
      emoji: "🕸️",
      weeks: "~2 weeks",
      outcome: "Design and debug retrieval and agent systems — not just call APIs.",
      stages: [
        { id: "s24", title: "Embeddings & vector search", mins: 150 },
        { id: "s50", title: "Document ingestion — where RAG actually breaks", mins: 150 },
        { id: "s25", title: "Building RAG", mins: 240 },
        { id: "s26", title: "Advanced RAG & the failure taxonomy", mins: 180 },
        { id: "s27", title: "Agent fundamentals", mins: 180 },
        { id: "s49", title: "MCP — writing and using servers", mins: 150 },
        { id: "s28", title: "Multi-agent, orchestration & real-time", mins: 240 }
      ]
    },
    {
      id: "t5",
      name: "Evaluation, Guardrails & AIDLC",
      emoji: "🧪",
      weeks: "~1.5 weeks",
      outcome: "Own the AIDLC practices named in the JD — what separates senior from junior candidates.",
      stages: [
        { id: "s29", title: "Evaluation & benchmarking", mins: 240 },
        { id: "s52", title: "Online experimentation — proving it works in production", mins: 150 },
        { id: "s30", title: "Guardrails, safety & red-teaming", mins: 180 },
        { id: "s31", title: "Experiment tracking, cost & performance", mins: 180 },
        { id: "s53", title: "Fine-tuning — the three times it's the right answer", mins: 180 }
      ]
    },
    {
      id: "t6",
      name: "Building the End-to-End AI Web App",
      emoji: "🌐",
      weeks: "~2 weeks",
      outcome: "Demo a real, deployed, multi-user AI web app — the strongest answer to \"have you shipped AI to production?\"",
      stages: [
        { id: "s32", title: "Architecture of an AI web application", mins: 120 },
        { id: "s33", title: "Backend: FastAPI, streaming & jobs", mins: 240 },
        { id: "s34", title: "Data layer: Postgres, pgvector, Redis", mins: 180 },
        { id: "s35", title: "Frontend: the chat & trace UI", mins: 240 },
        { id: "s36", title: "Auth, multi-tenancy & in-app safety", mins: 150 },
        { id: "s37", title: "Ship it: Docker, CI/CD, observability", mins: 240 },
        { id: "s38", title: "Enterprise & security hardening", mins: 180 },
        { id: "s55", title: "Running open models yourself", mins: 150 }
      ]
    },
    {
      id: "t7",
      name: "Solution Engineering & Career",
      emoji: "🚀",
      weeks: "~1 week",
      outcome: "Present, document and sell AI solutions — and pass the interview.",
      stages: [
        { id: "s39", title: "Reusable assets & architecture practice", mins: 120 },
        { id: "s48", title: "Building and distributing plugins", mins: 120 },
        { id: "s40", title: "Capstone finalization & demo", mins: 180 },
        { id: "s56", title: "Positioning a non-engineering background", mins: 120 },
        { id: "s41", title: "Interview preparation", mins: 240 }
      ]
    },
    {
      id: "t9",
      name: "Building Agents — Preparation to Delivery",
      emoji: "🤖",
      weeks: "~1.5 weeks",
      outcome: "Take an agent from a one-page design brief to a monitored production deployment — and know when not to build one.",
      stages: [
        { id: "s63", title: "Preparation: when an agent, scoping & the design brief", mins: 150 },
        { id: "s64", title: "Building the agent: loop, tools, memory, error handling", mins: 240 },
        { id: "s65", title: "Testing agents: evaluation, tracing & failure containment", mins: 180 },
        { id: "s66", title: "Delivery: deploy, monitor, hand over & operate", mins: 180 },
        { id: "s86", title: "Computer-use & browser agents", mins: 180 }
      ]
    },
    {
      id: "t10",
      name: "Writing MCP Servers — Preparation to Delivery",
      emoji: "🔌",
      weeks: "~1 week",
      outcome: "Design, build, secure and ship an MCP server other teams can actually adopt.",
      stages: [
        { id: "s67", title: "Preparation: MCP design — primitives, contracts & scope", mins: 120 },
        { id: "s68", title: "Building & testing the server", mins: 240 },
        { id: "s69", title: "Delivery: packaging, security review & distribution", mins: 150 }
      ]
    },
    {
      id: "t11",
      name: "Data Engineering for AI",
      emoji: "🛢",
      weeks: "~1.5 weeks",
      outcome: "Build the pipelines, quality gates and vector-store operations that AI systems stand on — and prove the data is AI-ready.",
      stages: [
        { id: "s70", title: "Preparation: data readiness, contracts & pipeline design", mins: 150 },
        { id: "s71", title: "Building ingestion: batch, streaming & document pipelines", mins: 240 },
        { id: "s72", title: "Quality gates, embedding ops & vector-store maintenance", mins: 210 },
        { id: "s73", title: "Delivery: lineage, access control, GDPR & operating the estate", mins: 180 },
        { id: "s87", title: "Knowledge graphs & GraphRAG in practice", mins: 180 }
      ]
    },
    {
      id: "t12",
      name: "MLOps & AI Platform Operations",
      emoji: "⚙️",
      weeks: "~1.5 weeks",
      outcome: "Run AI in production: CI/CD for models and prompts, serving, monitoring, incident response and cost control.",
      stages: [
        { id: "s74", title: "Preparation: platform requirements, environments & versioning strategy", mins: 150 },
        { id: "s75", title: "CI/CD for models & prompts: eval gates, canaries, rollback", mins: 240 },
        { id: "s76", title: "Serving & scaling: latency budgets, caching, GPU economics", mins: 210 },
        { id: "s77", title: "Delivery: observability, incident response, drift & cost operations", mins: 210 }
      ]
    },
    {
      id: "t13",
      name: "AI Security & Responsible AI",
      emoji: "🛡️",
      weeks: "~1.5 weeks",
      outcome: "Threat-model, defend, measure fairness and pass an audit — security and responsibility as engineering, not policy prose.",
      stages: [
        { id: "s78", title: "Preparation: threat modeling an AI system", mins: 150 },
        { id: "s79", title: "Defense in depth: injection, exfiltration & tool abuse", mins: 240 },
        { id: "s80", title: "Privacy, PII & fairness: measurement and mitigation", mins: 210 },
        { id: "s81", title: "Delivery: compliance mapping & the audit evidence pack", mins: 180 }
      ]
    },
    {
      id: "t14",
      name: "Fine-tuning & Model Customization",
      emoji: "🎛️",
      weeks: "~1.5 weeks",
      outcome: "Curate a dataset, tune with LoRA/QLoRA, prove it beats the base model, and serve it — the full customization loop.",
      stages: [
        { id: "s82", title: "Preparation: when to tune, dataset curation & formatting", mins: 180 },
        { id: "s83", title: "Training: LoRA & QLoRA hands-on", mins: 240 },
        { id: "s84", title: "Evaluation: proving the tune earns its keep", mins: 180 },
        { id: "s85", title: "Delivery: serving, monitoring & the retraining loop", mins: 180 }
      ]
    },
    {
      id: "t8",
      name: "AI Leadership & Program Management",
      emoji: "🧑‍💼",
      weeks: "~2.5 weeks",
      outcome: "Govern AI work and run an AI team — assess it, gate it, and lead it, rather than build it yourself.",
      note: "Optional for an individual-contributor role. Essential if you're targeting AI Program Manager, AI Engineering Manager, Head of AI, or a lead position. Stages 59–62 are the program management route and are the fastest credible move from a delivery background.",
      stages: [
        { id: "s59", title: "From program manager to AI program manager", mins: 150 },
        { id: "s60", title: "Governing the AI lifecycle", mins: 180 },
        { id: "s61", title: "Assessing data and models without building them", mins: 180 },
        { id: "s62", title: "Running AI programmes day to day", mins: 180 },
        { id: "s57", title: "From program manager to engineering manager", mins: 150 },
        { id: "s42", title: "Operating model & team design", mins: 150 },
        { id: "s43", title: "Portfolio management & stage gates", mins: 150 },
        { id: "s44", title: "Hiring & growing an AI team", mins: 180 },
        { id: "s45", title: "AI budget, vendors & FinOps", mins: 150 },
        { id: "s46", title: "Governance at scale & executive communication", mins: 180 }
      ]
    }
  ],

  /* Which tracks defend which JD requirement — drives the readiness meter. */
  jdMap: [
    { req: "Translate business problems into AI/ML, GenAI & Agentic approaches", tracks: ["t1"] },
    { req: "Hands-on experimentation across ML, GenAI, Agentic & emerging tech", tracks: ["t2", "t3", "t3b", "t4", "t14"] },
    { req: "Design, build & validate POCs and prototypes", tracks: ["t1", "t6"] },
    { req: "Production-oriented POCs: patterns, reusable assets, architecture, deployment", tracks: ["t6", "t7"] },
    { req: "Reusable prompts, workflows, eval frameworks & accelerators", tracks: ["t3", "t5", "t7", "t10"] },
    { req: "Transition POCs to production — scalable, maintainable, secure", tracks: ["t6", "t11", "t12"] },
    { req: "AIDLC: structured evaluation, benchmarking, experiment tracking, cost optimization", tracks: ["t5", "t12"] },
    { req: "RAG architectures, vector databases & semantic retrieval", tracks: ["t4", "t11"] },
    { req: "Prompt engineering & optimization techniques", tracks: ["t3"] },
    { req: "AI evaluation & guardrails", tracks: ["t5", "t13"] },
    { req: "Agentic AI: tool orchestration, multi-step reasoning, multi-agent, autonomy", tracks: ["t4", "t9"] },
    { req: "Evaluate emerging AI frameworks, platforms & technology stacks", tracks: ["t7"] },
    { req: "Technical readiness: scalability, dependencies, risk & mitigation", tracks: ["t6", "t7"] },
    { req: "Technical documentation & implementation-ready artifacts", tracks: ["t5", "t7"] }
  ],

  /* NOT from the source job description — these are the additional expectations
     for an AI Engineering Manager / lead role. Kept separate so the JD mapping
     above stays an honest reflection of the actual posting. */
  jdMapManager: [
    { req: "Design the team's operating model and where AI capability sits", tracks: ["t8"] },
    { req: "Run a portfolio of AI initiatives with stage gates and kill criteria", tracks: ["t8", "t1"] },
    { req: "Hire, assess and grow AI engineers", tracks: ["t8"] },
    { req: "Own AI budget, forecasting, vendor selection and unit economics", tracks: ["t8", "t5"] },
    { req: "Set engineering standards and a definition of done for AI work", tracks: ["t8", "t7"] },
    { req: "Organisational AI governance: model inventory, review boards, accountability", tracks: ["t8", "t6"] },
    { req: "Communicate AI strategy, risk and trade-offs to executives", tracks: ["t8", "t7"] },
    { req: "Govern the AI lifecycle end to end with gates that fire on evidence", tracks: ["t8"] },
    { req: "Assess data readiness and challenge a model result without building either", tracks: ["t8", "t2"] },
    { req: "Run the operating routine: intake, business case, RAID, status, estimating", tracks: ["t8"] }
  ]
};

/* ---- derived helpers ---- */
CURRICULUM.allStages = CURRICULUM.tracks.flatMap(t =>
  t.stages.map(s => ({ ...s, trackId: t.id, trackName: t.name, trackEmoji: t.emoji }))
);
CURRICULUM.stageById = id => CURRICULUM.allStages.find(s => s.id === id);
CURRICULUM.trackById = id => CURRICULUM.tracks.find(t => t.id === id);
CURRICULUM.stageIndex = id => CURRICULUM.allStages.findIndex(s => s.id === id);
CURRICULUM.totalStages = CURRICULUM.allStages.length;
CURRICULUM.totalMins = CURRICULUM.allStages.reduce((a, s) => a + (s.mins || 0), 0);
