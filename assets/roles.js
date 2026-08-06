/* ============================================================
   roles.js — single source of truth for target AI roles.
   The home-page selector, the role kit pages and role-aware
   progress all read this. Flow steps either reference a track
   id from CURRICULUM (track:"t3") or point at a page directly
   (href/title/meta). Loaded as a plain script, works on file://.
   ============================================================ */

const ROLES = {
  roles: [
    {
      id: "solution-engineer",
      name: "AI Solution Engineer",
      emoji: "🚀",
      tagline: "Build and ship production AI solutions end to end.",
      codeLevel: "Write & ship production code",
      description:
        "The flagship route this course was built backwards from: an AI Innovation / Solution Engineer measured by " +
        "how many AI solutions actually reach production and pay for themselves. POC → production, evaluation, " +
        "reusable assets, hands-on build.",
      fit: "For developers, or determined career-switchers willing to do the whole ladder. Don't half-do this one — the capstone is the credential.",
      jd: "ic",
      flow: [
        { track: "t0",  note: "Environment, Python, first API call." },
        { track: "t05", note: "Data, SQL, APIs, Git, math — the unlisted expectations. Skip-checks let you jump what you know." },
        { track: "t1",  note: "Business ask → scoped, metric-defined solution brief. Interviewers dig here hardest." },
        { track: "t2",  note: "The traditional-ML half of the JD, where GenAI-only candidates fail." },
        { track: "t3",  note: "Prompting as an engineering discipline." },
        { track: "t3b", note: "Image, video, voice — enough to design with them.", optional: true },
        { track: "t4",  note: "RAG, tools, agents — the core of most 2026 solution work." },
        { track: "t9",  note: "The agent specialisation: design brief → production, end to end.", optional: true },
        { track: "t10", note: "Ship an MCP server other teams adopt — a strong portfolio asset.", optional: true },
        { track: "t5",  note: "Evaluation, guardrails, cost. What separates a demo from a product." },
        { track: "t13", note: "Security & responsible AI: threat modeling, defense in depth, the audit pack. Enterprise interviews probe this hard." },
        { track: "t14", note: "Fine-tuning end to end — when it beats prompting and RAG, and how to prove it." },
        { track: "t6",  note: "The deployed app almost no other candidate has." },
        { track: "t7",  note: "Blueprints, portfolio, interview." },
        { href: "final-exam.html", title: "Final assessment", emoji: "🎓", meta: "75 questions + 3 system-design scenarios", note: "Scored line by line against the job description." },
        { href: "roles/solution-engineer.html", title: "Role kit — AI Solution Engineer", emoji: "🧰", meta: "materials · scenarios · interview Q&A", note: "Curated materials and interview preparation for this role." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    },
    {
      id: "delivery-manager",
      name: "AI Program / Delivery Manager",
      emoji: "🧭",
      tagline: "Run AI programmes: governance, stage gates, POC → production.",
      codeLevel: "Read code, run the pipeline, challenge a number",
      description:
        "Your existing delivery job with AI-specific literacy on top: dependencies, governance, stage gates, and " +
        "getting POCs to production against organisational friction. The strongest fit for experienced program managers.",
      fit: "Strongest fit from program/project management — least change. Stage 59 scores your eight gaps and gives the study plan.",
      jd: "manager",
      flow: [
        { href: "switching-in.html", title: "Switching in", emoji: "🔀", meta: "role map · what transfers", note: "Read this first — it is written for your starting point." },
        { track: "t0",  note: "Enough hands-on to never be bluffable about the basics." },
        { href: "stages/s59.html", title: "Stage 59 — the PM route", emoji: "🗺", meta: "the eight gaps, scored", note: "The whole route in one stage: gaps, scores, study plan." },
        { track: "t1",  note: "Problem framing is the shared language between you and the build team." },
        { track: "t3",  note: "Hands-on prompting credibility — build small things yourself." },
        { track: "t5",  note: "Evaluation literacy: how to challenge '94% accurate'." },
        { track: "t8",  note: "Lifecycle governance, assessment, the day-to-day routine (stages 59–62 especially)." },
        { href: "ai-pm-playbook.html", title: "AI PM playbook", emoji: "🎤", meta: "28 Q&A · 10 in-tray scenarios", note: "Interview preparation built for this exact role." },
        { href: "roles/delivery-manager.html", title: "Role kit — AI Program / Delivery Manager", emoji: "🧰", meta: "materials · scenarios · interview Q&A", note: "Curated materials and extra scenarios for this role." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    },
    {
      id: "product-manager",
      name: "AI Product Manager",
      emoji: "🧩",
      tagline: "Decide what to build, what to say no to, and how to measure it.",
      codeLevel: "Read code, prototype with AI tools",
      description:
        "Problem framing, user research, unit economics and the discipline of deciding what not to build — with " +
        "enough hands-on AI to be credible in the room with engineers.",
      fit: "Strong fit from program management or existing product roles. You don't need Tracks 2 or 6 in depth.",
      jd: "manager",
      flow: [
        { track: "t0",  note: "Setup and first API calls — prototype-level fluency." },
        { track: "t1",  note: "The core of the job: business ask → scoped solution brief." },
        { track: "t3",  note: "Enough hands-on prompting to prototype and to smell over-promising." },
        { href: "usecases.html", title: "Use-case gallery", emoji: "🗂", meta: "20 worked solution designs", note: "Pattern library: problem → architecture → evaluation → cost → risks." },
        { track: "t5",  note: "Evaluation and cost — the numbers you'll be accountable for." },
        { track: "t4",  note: "RAG & agents at architecture level — skim the code, own the trade-offs.", optional: true },
        { track: "t8",  note: "Portfolio, stage gates, executive communication." },
        { href: "roles/product-manager.html", title: "Role kit — AI Product Manager", emoji: "🧰", meta: "materials · scenarios · interview Q&A", note: "Curated materials and interview preparation for this role." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    },
    {
      id: "engineering-manager",
      name: "AI Engineering Manager",
      emoji: "🧑‍💼",
      tagline: "Lead AI engineers: hiring, portfolio, operating model, technical bar.",
      codeLevel: "Read & review code — be un-bluffable, not the best engineer",
      description:
        "People growing, technical outcomes being sound, hiring, budget and FinOps, governance at scale. The most " +
        "common lateral move in the industry for experienced managers.",
      fit: "Strong fit for experienced managers. The two things to get right are the technical bar and the sequencing — Stage 57 is the whole path.",
      jd: "manager",
      flow: [
        { href: "stages/s57.html", title: "Stage 57 — the EM path", emoji: "🗺", meta: "technical bar · sequencing", note: "Read first: the whole path in one stage." },
        { track: "t0",  note: "Hands-on basics — you must be able to run what your team builds." },
        { track: "t1",  note: "Framing discipline you'll enforce in every kickoff." },
        { track: "t3",  note: "Enough depth to review prompt-engineering work honestly." },
        { track: "t4",  note: "RAG & agents — read the code, form your own view.", optional: true },
        { track: "t5",  note: "Evaluation literacy — the un-bluffable part." },
        { track: "t13", note: "Security & responsible AI: you sign off the risk, so you need the threat-model vocabulary.", optional: true },
        { track: "t8",  note: "The core: operating model, hiring, budget & FinOps, governance, exec communication." },
        { href: "roles/engineering-manager.html", title: "Role kit — AI Engineering Manager", emoji: "🧰", meta: "materials · scenarios · interview Q&A", note: "Curated materials and interview preparation for this role." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    },
    {
      id: "solutions-architect",
      name: "Solutions Architect / Forward-Deployed Engineer",
      emoji: "🏛",
      tagline: "Turn a customer's business problem into an architecture — then build it in front of them.",
      codeLevel: "Write real code, in front of a customer",
      description:
        "Translating business problems into architectures and building them while someone watches. Your stakeholder " +
        "skills are the hard half — and most engineers are worse at them.",
      fit: "Good, underrated target for people with strong stakeholder skills acquiring the technical half.",
      jd: "ic",
      flow: [
        { track: "t0",  note: "Foundations." },
        { track: "t05", note: "Data, APIs, Git — customer environments assume all of it." },
        { track: "t1",  note: "The defining skill: business problem → architecture, with numbers." },
        { track: "t3",  note: "Hands-on prompting — you will demo live." },
        { track: "t4",  note: "RAG & agents: the architectures you'll actually be selling and shipping." },
        { track: "t9",  note: "Agent projects end to end — the scoping discipline your proposals need.", optional: true },
        { href: "usecases.html", title: "Use-case gallery", emoji: "🗂", meta: "20 worked solution designs", note: "Your pattern library for discovery calls." },
        { track: "t5",  note: "Evaluation & guardrails — what you promise has to be measurable." },
        { track: "t13", note: "Security & responsible AI: customers ask about threat models and compliance before they ask about accuracy.", optional: true },
        { track: "t6",  note: "Build and deploy the reference app you'll demo from." },
        { track: "t7",  note: "Blueprints and the interview." },
        { href: "final-exam.html", title: "Final assessment", emoji: "🎓", meta: "75 questions + 3 system-design scenarios", note: "The system-design scenarios are this role's interview format." },
        { href: "roles/solutions-architect.html", title: "Role kit — Solutions Architect", emoji: "🧰", meta: "materials · scenarios · interview Q&A", note: "Curated materials and interview preparation for this role." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    },
    {
      id: "data-engineer",
      name: "AI Data Engineer",
      emoji: "🛢",
      tagline: "Build the pipelines, stores and quality gates every AI system stands on.",
      codeLevel: "Write production data code (SQL + Python)",
      description:
        "Most AI projects fail on data access and data quality before they fail on modelling. This route goes deep " +
        "on data modelling, SQL, pipelines, embeddings and vector stores, and the evaluation of data-dependent systems.",
      fit: "For analysts and backend developers moving toward AI platforms. Depth in T0.5 and the data half of T6 matters more than breadth.",
      jd: "ic",
      flow: [
        { track: "t0",  note: "Foundations." },
        { track: "t05", note: "Go deep, not skip: data & SQL (s03) is your core chapter." },
        { track: "t2",  note: "Feature thinking, time series, what models need from data." },
        { track: "t1",  note: "Framing: know why the pipeline exists and what number it moves.", optional: true },
        { track: "t4",  note: "Embeddings, chunking, retrieval — the data engineering of RAG." },
        { track: "t11", note: "Your core track: pipelines, quality gates, vector-store ops, GDPR — preparation to delivery." },
        { track: "t5",  note: "Data drift, decay, evaluation sets — quality gates are your job." },
        { track: "t6",  note: "pgvector, ingestion and the deployment path — the data half of the app.", optional: true },
        { href: "final-exam.html", title: "Final assessment", emoji: "🎓", meta: "75 questions + 3 system-design scenarios", note: "Cross-track check before you call yourself done." },
        { href: "roles/data-engineer.html", title: "Role kit — AI Data Engineer", emoji: "🧰", meta: "materials · scenarios · interview Q&A", note: "Curated materials and interview preparation for this role." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    },
    {
      id: "mlops-engineer",
      name: "MLOps / AI Platform Engineer",
      emoji: "⚙️",
      tagline: "Make AI systems deployable, observable, cheap and safe to run.",
      codeLevel: "Write production infra & glue code",
      description:
        "Deployment, monitoring, cost control, guardrails, CI for models and prompts. The platform work that turns " +
        "one team's POC into something the whole company can run.",
      fit: "For DevOps / platform engineers adding the AI layer. T5 and T6 are the core; the capstone's deploy/monitor stages are your portfolio.",
      jd: "ic",
      flow: [
        { track: "t0",  note: "Foundations." },
        { track: "t05", note: "APIs, Git hygiene, systems basics — mostly review for you, take the skip-checks." },
        { track: "t3",  note: "Enough prompting to test and version what runs on your platform.", optional: true },
        { track: "t4",  note: "RAG & agent architectures — what you'll be operating." },
        { track: "t5",  note: "The core: evaluation, guardrails, AIDLC, cost." },
        { track: "t12", note: "Your core track: CI/CD for models & prompts, serving, incidents, cost ops — preparation to delivery." },
        { track: "t13", note: "Security & responsible AI — the platform enforces it, so you own the controls: defense in depth, PII, audit." },
        { track: "t14", note: "Fine-tuning ops: dataset pipelines, tuned-model serving and the retraining loop land on your platform.", optional: true },
        { track: "t6",  note: "Deploy & monitor stages are the job. Do the capstone deployment for real." },
        { track: "t10", note: "MCP servers are the integration surface you'll be operating — build one yourself.", optional: true },
        { track: "t7",  note: "Reusable assets & blueprints — platform thinking.", optional: true },
        { href: "final-exam.html", title: "Final assessment", emoji: "🎓", meta: "75 questions + 3 system-design scenarios", note: "Cross-track check before you call yourself done." },
        { href: "roles/mlops-engineer.html", title: "Role kit — MLOps / AI Platform Engineer", emoji: "🧰", meta: "materials · scenarios · interview Q&A", note: "Curated materials and interview preparation for this role." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    },
    {
      id: "business-analyst",
      name: "AI Business Analyst / Consultant",
      emoji: "📋",
      tagline: "Find, frame and size the AI opportunities worth doing.",
      codeLevel: "Read code, prototype with no-code / AI tools",
      description:
        "Requirements, use-case discovery, business cases and honest feasibility calls. The person who stops the " +
        "organisation from building the wrong thing expensively.",
      fit: "For BAs and consultants adding AI literacy. Framing plus evaluation literacy is the whole differentiator.",
      // IC map, not manager: a BA's route is framing + prompting + evaluation
      // (t1/t3/t5), which the IC jdMap covers in 8 rows; the manager map is
      // team/portfolio/budget (t8) and matched only 2, most of them dimmed.
      jd: "ic",
      flow: [
        { track: "t0",  note: "Foundations — first API calls make everything else concrete." },
        { track: "t1",  note: "The core of the role: business ask → scoped, scored solution brief." },
        { href: "usecases.html", title: "Use-case gallery", emoji: "🗂", meta: "20 worked solution designs", note: "Study all twenty — this is your pattern library." },
        { track: "t3",  note: "Hands-on prompting: prototype the idea before proposing it." },
        { track: "t5",  note: "Evaluation & cost literacy — challenge the numbers in every proposal." },
        { href: "ai-lifecycle.html", title: "The AI lifecycle", emoji: "🔁", meta: "8 phases · artefacts · exit criteria", note: "The governing reference you'll structure engagements around." },
        { href: "roles/business-analyst.html", title: "Role kit — AI Business Analyst", emoji: "🧰", meta: "materials · scenarios · interview Q&A", note: "Curated materials and interview preparation for this role." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    },
    {
      id: "ml-engineer",
      name: "ML Engineer / Researcher",
      emoji: "🔬",
      tagline: "Model development, experimentation, the maths — the long road.",
      codeLevel: "Deep — maths and modelling",
      timelineOverride: "Years, not months — honest map inside",
      description:
        "Model development, experimentation and publication. Honest framing: this course gives you the applied " +
        "foundation and a realistic map, not the destination — the rest is degrees-deep maths and research practice.",
      fit: "Poor fit as a fast career switch. Choose it because you want the work, not the title.",
      jd: "ic",
      flow: [
        { track: "t0",  note: "Foundations." },
        { track: "t05", note: "The math stage (s06) is your on-ramp — then go far beyond it." },
        { track: "t2",  note: "Your core track. Do every worked example, then the classic external courses." },
        { track: "t14", note: "Fine-tuning & customization: dataset curation, LoRA/QLoRA, tuned-model evaluation — the applied half of the research job." },
        { track: "t4",  note: "Modern applied stack — even researchers ship RAG baselines.", optional: true },
        { track: "t5",  note: "Evaluation methodology — the research skill that transfers everywhere." },
        { href: "ml-reference.html", title: "ML reference", emoji: "📐", meta: "11 model families · every metric", note: "Keep it open while you study." },
        { href: "roles/ml-engineer.html", title: "Role kit — ML Engineer", emoji: "🧰", meta: "materials · the honest long-road map", note: "Where to go after this course: courses, books, papers." },
        { href: "rehearse.html", title: "Interview rehearsal", emoji: "🎤", meta: "5 questions · out loud · self-scored", note: "Weekly from here on: the bank goes from screening to senior depth." }
      ]
    }
  ],

  byId(id) { return this.roles.find(r => r.id === id) || null; },

  /* Track ids a role's flow covers (for role-aware progress). */
  tracksFor(id) {
    const r = this.byId(id);
    if (!r) return CURRICULUM.tracks.map(t => t.id);
    return r.flow.filter(s => s.track).map(s => s.track);
  },

  /* Timeline computed from the actual study minutes on the route, never typed
     by hand — hand-written strings had drifted badly from the mins data
     ("~5–6 weeks" for a 44-hour route). Core tracks only; `optional` steps are
     reported separately; reference pages carry no mins and aren't counted.
     A role can still set `timelineOverride` when a computed figure would
     mislead (ml-engineer: the honest answer is "years", not "≈66h"). */
  estimate(id, minsPerDay = 120) {
    const r = this.byId(id);
    if (!r || typeof CURRICULUM === "undefined") return null;
    const sum = wantOptional => r.flow
      .filter(s => s.track && !!s.optional === wantOptional)
      .flatMap(s => (CURRICULUM.trackById(s.track) || { stages: [] }).stages)
      .reduce((a, s) => a + (s.mins || 0), 0);
    const core = sum(false), optional = sum(true);
    const hours = Math.round(core / 60);
    const weeks = Math.max(1, Math.round(core / minsPerDay / 5)); // 5 study days/week
    return {
      hours,
      optionalHours: Math.round(optional / 60),
      weeks,
      label: `≈${hours}h · ~${weeks} wk at 2h/day`
    };
  },

  /* The string for a role card pill: the honest computed figure, unless the
     role declares an override. */
  timelineLabel(id) {
    const r = this.byId(id);
    if (!r) return "";
    if (r.timelineOverride) return r.timelineOverride;
    const e = this.estimate(id);
    return e ? e.label : "";
  }
};

const ROLE_STORE_KEY = "airready-role";
const RoleStore = {
  get() { try { return localStorage.getItem(ROLE_STORE_KEY); } catch (e) { return null; } },
  set(id) {
    try {
      localStorage.setItem(ROLE_STORE_KEY, id);
      const r = ROLES.byId(id);
      // name mirrored separately so layout.js can show it on pages that don't load roles.js
      if (r) localStorage.setItem(ROLE_STORE_KEY + "-name", r.emoji + " " + r.name);
    } catch (e) {}
  },
  clear() {
    try {
      localStorage.removeItem(ROLE_STORE_KEY);
      localStorage.removeItem(ROLE_STORE_KEY + "-name");
    } catch (e) {}
  }
};
