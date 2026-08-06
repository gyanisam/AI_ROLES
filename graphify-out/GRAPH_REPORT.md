# Graph Report - .  (2026-08-06)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 702 nodes · 950 edges · 180 communities (116 shown, 64 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.68)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ChunkStore
- retrieve
- answer_question
- llm.py
- rag.py
- verify.py
- models.py
- registry.py
- cli.py
- test_mcp_server.py
- Reusable Assets & Architecture Practice
- AI-ready Home
- style.py
- Core Prompting Techniques
- readmission.py
- Agent System v1
- From program manager to AI program manager
- layout.js
- Orientation — what this role actually is
- AI Solution Engineer Role Kit
- Optimization: Cost, Latency, Caching, Routing
- Agent fundamentals
- PostgreSQL + pgvector
- Document ingestion — where RAG actually breaks
- Python for AI — the 20% you'll use daily
- Data & SQL essentials
- Deep learning & transformers
- Structured Output & Tool Calling
- Prompt Pattern Library
- Image Prompt Engineering
- roles.js
- APIs, the web & systems basics
- Just-enough math (visual, no pain)
- Business problem → AI solution
- run_eval
- Input Guardrail
- Realtime voice — agents you talk to
- Running open models yourself
- curriculum.js
- quiz.js
- careassist/__init__.py
- ML Reference
- run.sh
- Git, collaboration & engineering hygiene
- How AI projects actually run
- ML fundamentals
- Prompt Engineering for Development
- Multimodal foundations: how diffusion works
- chunk_document
- Supervisor + Workers Pattern
- Streaming Request Path
- Fine-tuning — the three times it's the right answer
- Running AI programmes day to day
- distro
- f2py
- graphify
- graphify-mcp
- httpx
- idna
- numpy-config
- pip
- pip3
- tqdm
- Glossary
- Model Atlas
- Resources
- AI Business Analyst / Consultant Role Kit
- AI Data Engineer Role Kit
- AI Program / Delivery Manager Role Kit
- AI Engineering Manager Role Kit
- ML Engineer / Researcher Role Kit
- MLOps / AI Platform Engineer Role Kit
- AI Product Manager Role Kit
- Solutions Architect / Forward-Deployed Engineer Role Kit
- Embeddings & Vector Search
- AutoGen
- CrewAI
- Debate Pattern
- LangGraph
- Parallel Fan-out Pattern
- Reflection Pattern
- Sequential Chain Pattern
- Output Guardrail
- Experiment Tracking
- Tracing
- Background Job Path
- Hiring & Growing an AI Team
- AI Budget, Vendors & FinOps
- Positioning a non-engineering background
- Foundations
- Surrounding Engineering Foundations
- Problem Framing & Solution Design
- Machine Learning & Deep Learning Core
- Prompt Engineering
- Building the End-to-End AI Web App
- Solution Engineering & Career
- Job Description Screenshot 1
- careassist
- AI-ready

## God Nodes (most connected - your core abstractions)
1. `ChunkStore` - 29 edges
2. `answer_question()` - 20 edges
3. `Report` - 20 edges
4. `retrieve()` - 19 edges
5. `sync()` - 19 edges
6. `ask()` - 18 edges
7. `get_store()` - 18 edges
8. `main()` - 18 edges
9. `Session` - 17 edges
10. `run_agent()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Building RAG` --conceptually_related_to--> `Job Description Screenshot 2`  [EXTRACTED]
  AI-Training/stages/s25.html → Ref Cource/WhatsApp Image 2026-07-26 at 00.47.40.jpeg
- `Agent fundamentals` --conceptually_related_to--> `Job Description Screenshot 2`  [EXTRACTED]
  AI-Training/stages/s27.html → Ref Cource/WhatsApp Image 2026-07-26 at 00.47.40.jpeg
- `RAG & Agentic AI` --conceptually_related_to--> `Job Description Screenshot 2`  [EXTRACTED]
  AI-Training/tracks/t4.html → Ref Cource/WhatsApp Image 2026-07-26 at 00.47.40.jpeg
- `check_answerability()` --calls--> `answerability()`  [INFERRED]
  AI-Training/capstone/evals/run_eval.py → AI-Training/capstone/src/careassist/retrieval/ingest.py
- `check_answerability()` --calls--> `get_store()`  [INFERRED]
  AI-Training/capstone/evals/run_eval.py → AI-Training/capstone/src/careassist/runtime.py

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Agent Orchestration Patterns** — ai_training_stages_s28_sequential_chain, ai_training_stages_s28_routing, ai_training_stages_s28_parallel_fan_out, ai_training_stages_s28_supervisor_workers, ai_training_stages_s28_reflection, ai_training_stages_s28_debate [EXTRACTED 1.00]
- **AI Development Lifecycle (AIDLC) Practices** — ai_training_stages_s29_golden_dataset, ai_training_stages_s31_experiment_tracking, ai_training_stages_s31_tracing, ai_training_stages_s37_docker_cicd [INFERRED 0.90]
- **Healthcare AI Safety Layers** — ai_training_stages_s30_input_guardrail, ai_training_stages_s30_output_guardrail, ai_training_stages_s36_multi_tenancy, ai_training_stages_s38_phi_data_flow [INFERRED 0.95]
- **Track 8: AI Leadership & Program Management** — ai_training_stages_s42_operating_model, ai_training_stages_s43_portfolio_management, ai_training_stages_s44_hiring_growing, ai_training_stages_s45_budget_finops, ai_training_stages_s46_governance_scale [EXTRACTED 1.00]
- **Asset Reusability & Distribution Pattern** — ai_training_stages_s39_reusable_assets, ai_training_stages_s47_agent_skills, ai_training_stages_s48_plugins, ai_training_stages_s49_mcp [INFERRED 0.85]
- **CareAssist Capstone Project** — ai_training_stages_s00, ai_training_stages_s01, ai_training_llm_py, ai_training_decisions_md [EXTRACTED 1.00]
- **AI Career Transition Paths** — ai_training_stages_s56_html, ai_training_stages_s57_html, ai_training_stages_s59_html [EXTRACTED 0.90]
- **AI Governance & Lifecycle Framework** — ai_training_stages_s59_html, ai_training_stages_s60_html, ai_training_stages_s61_html [EXTRACTED 1.00]
- **RAG Operational Dependencies** — ai_training_stages_s50_html, ai_training_stages_s51_html, ai_training_stages_s54_html [INFERRED 0.70]
- **RAG Pipeline Components** — ai_training_stages_s25_chunk_document, ai_training_stages_s25_hybrid_search, ai_training_stages_s25 [EXTRACTED 1.00]
- **Agentic Loop Pattern** — ai_training_stages_s27_run_agent, ai_training_stages_s27 [EXTRACTED 1.00]
- **AI Training Curriculum Flow** — ai_training_index, ai_training_progress, ai_training_final_exam [EXTRACTED 0.95]
- **AI Governance & Program Management** — ai_training_ai_lifecycle, ai_training_ai_pm_playbook, ai_training_switching_in [INFERRED 0.85]
- **Technical Reference Materials** — ai_training_ml_reference, ai_training_model_atlas, ai_training_glossary [INFERRED 0.80]
- **Track 0.5 · Surrounding Engineering Foundations** — ai_training_stages_s03, ai_training_stages_s04, ai_training_stages_s05, ai_training_stages_s06, ai_training_stages_s07 [EXTRACTED 1.00]
- **Look-ahead Bias Pattern** — ai_training_stages_s02, ai_training_stages_s03, ai_training_stages_s11 [EXTRACTED 0.90]
- **AI Solution Design and Evaluation** — ai_training_stages_s08, ai_training_stages_s09, ai_training_stages_s10 [INFERRED 0.85]
- **Core Prompt Engineering Techniques** — ai_training_stages_s14_zero_shot, ai_training_stages_s14_few_shot, ai_training_stages_s14_chain_of_thought, ai_training_stages_s14_decomposition [EXTRACTED 0.90]
- **RAG Optimization & Retrieval Flow** — ai_training_stages_s24_embeddings_vector_search, ai_training_stages_s26_advanced_rag_failure_taxonomy, ai_training_stages_s26_contextual_retrieval [EXTRACTED 0.85]
- **Multimodal Creative Pipeline** — ai_training_stages_s20_image_prompt_engineering, ai_training_stages_s21_video_prompt_engineering, ai_training_stages_s22_ai_movie_creation [EXTRACTED 0.90]

## Communities (180 total, 64 thin omitted)

### Community 0 - "ChunkStore"
Cohesion: 0.06
Nodes (53): ingest(), Stage 50 — the pipeline before chunking, and the three sync cases., answerability(), clean(), content_hash(), extract_text(), Extracted, ExtractionError (+45 more)

### Community 1 - "retrieve"
Cohesion: 0.07
Nodes (46): Chunk, approx_tokens(), chunk_document(), Structure-aware chunking — Stage 25. Split on headings first, only split long…, Rough count. Good enough for chunk sizing; use the real tokenizer for cost., -> [(heading_path, body)], Split on paragraph boundaries, never mid-sentence., split_by_size() (+38 more)

### Community 2 - "answer_question"
Cohesion: 0.07
Nodes (45): CaseResult, check_answerability(), deterministic_checks(), Path, Evaluation harness — Stage 29. Deterministic checks first, gating the…, Free, instant, perfectly reliable. Run these before spending on a judge., Is the expected content in the corpus AT ALL? — Stage 50. Reported separately…, run() (+37 more)

### Community 3 - "llm.py"
Cohesion: 0.07
Nodes (34): Configuration. Everything has a safe default so the project runs unconfigured., No key means the deterministic fake provider, not a crash., Settings, AnthropicProvider, ask(), _best_sentence(), BudgetExceeded, cache_key() (+26 more)

### Community 4 - "rag.py"
Cohesion: 0.09
Nodes (33): looks_like_injection(), Prompt-injection handling — Stage 30. Two things here, and only one of them is…, Returns the patterns that matched. Empty list means nothing obvious., wrap_untrusted(), Action, check_output(), GuardResult, _normalise() (+25 more)

### Community 5 - "verify.py"
Cohesion: 0.15
Nodes (34): check_capstone_wiring(), check_curriculum(), check_env(), check_markup(), check_pages(), check_prompts(), check_py_syntax(), check_py_tests() (+26 more)

### Community 6 - "models.py"
Cohesion: 0.10
Nodes (25): extract_medications(), extract_with_repair(), BaseModel, Structured extraction with a repair loop — Stage 15. Ask, validate, and on…, Models love wrapping JSON in markdown. Remove it before parsing., A schema-valid object can still contain an invented quote. This is the cheapest…, Returns (extraction, unsupported_quotes)., strip_fences() (+17 more)

### Community 7 - "registry.py"
Cohesion: 0.10
Nodes (21): check_grounding(), prompt_index(), prompt_template(), tool, CareAssist MCP server — Stage 49. Exposes the guideline corpus and the…, A versioned CareAssist prompt template. Read-only, so it is a resource rather…, Every prompt in the registry, with its versions., Search clinical guidelines by topic. Use when you need current clinical… (+13 more)

### Community 8 - "cli.py"
Cohesion: 0.17
Nodes (16): agent(), demo(), eval_(), extract(), guardrails(), _h(), _mode(), profile() (+8 more)

### Community 9 - "test_mcp_server.py"
Cohesion: 0.11
Nodes (14): MCP server tests — Stage 49. The SDK is an optional extra, so these tests…, The single most common way to break a stdio server: stdout is the JSON-RPC…, Pre-2.0 tutorials show a different path; pinning this catches a silent…, The docstring IS the tool description the model reads — it is prompt text, not…, Otherwise the model treats 'no results' as a glitch and either retries or…, Authorisation is enforced against the server's own session. A client must not…, source(), test_every_tool_has_a_substantial_docstring() (+6 more)

### Community 10 - "Reusable Assets & Architecture Practice"
Cohesion: 0.17
Nodes (12): Architecture Decision Records (ADR), Extracted Eval Harness, Reusable Assets & Architecture Practice, Capstone Finalization & Demo, Interview Preparation, AI Platform Team, Operating Model & Team Design, Portfolio Management & Stage Gates (+4 more)

### Community 11 - "AI-ready Home"
Cohesion: 0.22
Nodes (10): The AI Lifecycle, AI Program Manager Playbook, Capstone Infrastructure, CareAssist Capstone, Final Assessment, AI-ready Home, Progress Dashboard, Spec-driven Development (+2 more)

### Community 12 - "style.py"
Cohesion: 0.27
Nodes (7): budget(), Character, main(), The style block — Stage 20. The single most useful artefact in AI image and…, Still frame first. Cheap to iterate, and it becomes the video's first frame —…, Describe camera and subject motion separately. Models conflate them if you…, Shot

### Community 13 - "Core Prompting Techniques"
Cohesion: 0.25
Nodes (8): Chain of Thought, Core Prompting Techniques, Decomposition, Few-shot, ReAct, Reflexion, Self-consistency, Zero-shot

### Community 14 - "readmission.py"
Cohesion: 0.43
Nodes (6): evaluate(), main(), make_data(), The classical ML baseline — Stage 10. Before anyone spends money on an LLM,…, Synthetic, with a real signal and one deliberate trap., _require()

### Community 15 - "Agent System v1"
Cohesion: 0.33
Nodes (6): Agent System v1, Classify Urgency v1, Extract Findings v1, RAG Answer v1, Verify Claim v1, Writing Specs

### Community 16 - "From program manager to AI program manager"
Cohesion: 0.40
Nodes (6): From program manager to engineering manager, Train, evaluate, predict — the full lifecycle, From program manager to AI program manager, Governing the AI lifecycle, Assessing data and models without building them, scikit-learn

### Community 18 - "Orientation — what this role actually is"
Cohesion: 0.40
Nodes (5): DECISIONS.md (Decision Log), llm.py (Reusable Wrapper), Orientation — what this role actually is, Setup & your first API call, POC-to-Production Conversion

### Community 19 - "AI Solution Engineer Role Kit"
Cohesion: 0.40
Nodes (5): AI Solution Engineer Role Kit, Use-case Gallery, Agentic AI, Evaluation Harness, Retrieval-Augmented Generation (RAG)

### Community 20 - "Optimization: Cost, Latency, Caching, Routing"
Cohesion: 0.40
Nodes (5): Model Cascades, Optimization: Cost, Latency, Caching, Routing, Prompt Caching, Advanced RAG & Failure Taxonomy, Contextual Retrieval

### Community 21 - "Agent fundamentals"
Cohesion: 0.60
Nodes (5): Building RAG, Agent fundamentals, run_agent, RAG & Agentic AI, Job Description Screenshot 2

### Community 22 - "PostgreSQL + pgvector"
Cohesion: 0.40
Nodes (5): CareAssist Web App Architecture, Hybrid Search Query, PostgreSQL + pgvector, Multi-tenancy Isolation, Docker & CI/CD Pipeline

### Community 23 - "Document ingestion — where RAG actually breaks"
Cohesion: 0.40
Nodes (5): Document ingestion — where RAG actually breaks, Reasoning models — when thinking is the product, Online experimentation — proving it works in production, Docling, pdfplumber

### Community 25 - "Python for AI — the 20% you'll use daily"
Cohesion: 0.50
Nodes (4): Python for AI — the 20% you'll use daily, asyncio.Semaphore, pandas.DataFrame, Pydantic BaseModel

### Community 26 - "Data & SQL essentials"
Cohesion: 0.50
Nodes (4): Data & SQL essentials, Time series & streaming data, SQL Window Functions, Walk-forward Validation

### Community 27 - "Deep learning & transformers"
Cohesion: 0.50
Nodes (4): Deep learning & transformers, How LLMs decode, and prompt anatomy, LLM Decoding Loop, Transformer Attention (Q, K, V)

### Community 28 - "Structured Output & Tool Calling"
Cohesion: 0.50
Nodes (4): Validation & Repair Loop, Structured Output & Tool Calling, Tool Calling, Multimodal Understanding (Vision)

### Community 29 - "Prompt Pattern Library"
Cohesion: 0.50
Nodes (4): Classification Pattern, Extraction Pattern, Prompt Pattern Library, Routing Pattern

### Community 30 - "Image Prompt Engineering"
Cohesion: 0.50
Nodes (4): Image Prompt Engineering, Seven-slot Grammar, Video Prompt Engineering, AI Movie Creation

### Community 32 - "APIs, the web & systems basics"
Cohesion: 0.67
Nodes (3): APIs, the web & systems basics, Exponential Backoff with Jitter, HTTP Status Codes

### Community 33 - "Just-enough math (visual, no pain)"
Cohesion: 0.67
Nodes (3): Just-enough math (visual, no pain), Cosine Similarity, Gradient Descent

### Community 34 - "Business problem → AI solution"
Cohesion: 0.67
Nodes (3): Business problem → AI solution, Use-case gallery: 12 worked solution designs, Solution Brief Template

### Community 35 - "run_eval"
Cohesion: 0.67
Nodes (3): Golden Dataset, LLM-as-Judge, run_eval()

### Community 37 - "Realtime voice — agents you talk to"
Cohesion: 0.67
Nodes (3): Realtime voice — agents you talk to, LiveKit Agents, Pipecat

### Community 38 - "Running open models yourself"
Cohesion: 0.67
Nodes (3): Running open models yourself, Ollama, vLLM

## Knowledge Gaps
- **121 isolated node(s):** `CURRICULUM`, `QUIZ`, `careassist`, `Character`, `run.sh script` (+116 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **64 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ChunkStore` connect `ChunkStore` to `cli.py`, `retrieve`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `get_store()` connect `retrieve` to `ChunkStore`, `answer_question`, `rag.py`, `registry.py`, `test_mcp_server.py`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Why does `retrieve()` connect `retrieve` to `ChunkStore`, `answer_question`, `rag.py`, `registry.py`, `test_mcp_server.py`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `ChunkStore` (e.g. with `Extracted` and `ExtractionError`) actually correct?**
  _`ChunkStore` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `retrieve()` (e.g. with `test_search_logic_respects_acls()` and `test_search_logic_returns_hits_for_a_known_topic()`) actually correct?**
  _`retrieve()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `CURRICULUM`, `QUIZ`, `careassist` to the rest of the system?**
  _121 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ChunkStore` be split into smaller, more focused modules?**
  _Cohesion score 0.0597567424643046 - nodes in this community are weakly interconnected._