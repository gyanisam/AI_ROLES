QUIZ.register("s74", [
{type:"mc",topic:"release tuple",q:"In an LLM application, what constitutes 'the release'?",
 options:[
 {t:"The tuple of model id, prompt, parameters, tool schemas — evidenced by a versioned eval set.",correct:true,why:"A change to any one of them is a behaviour change. Version them together in one manifest or your diffs lie."},
 {t:"The prompt file, since that's what changes most.",why:"Most frequent isn't the same as complete. A temperature change or reworded tool description changes behaviour with the prompt untouched."},
 {t:"The application code.",why:"Code matters, but the AI behaviour is mostly produced by configuration the code merely loads."},
 {t:"The model weights.",why:"With API-served models you don't hold weights at all — you hold a pinned model id, which is one element of the tuple."}]},
{type:"mc",topic:"environments",q:"Why must staging run the exact production model id?",
 options:[
 {t:"Because eval results against a different model are evidence about the wrong distribution.",correct:true,why:"The gate exists to predict prod behaviour. A prompt that passes on a cheap model can regress on the prod one, and vice versa."},
 {t:"Because cheaper models can't follow prompts.",why:"They often can. The issue is that they behave differently, not worse in every way."},
 {t:"Because providers require it contractually.",why:"No such requirement exists."},
 {t:"It doesn't have to — staging is only for testing code.",why:"For AI systems, staging's main job is gating configuration changes with evals against the real model."}]},
{type:"multi",topic:"tenant analysis",q:"Which tenant-interview findings should directly change the platform design? Select all that apply.",
 options:[
 {t:"One tenant handles PHI",correct:true,why:"Drives log redaction, retention policy, allowed providers, possibly a self-hosted route."},
 {t:"Prompts are edited weekly by non-engineers",correct:true,why:"Demands an eval-gated promotion path that doesn't require an engineer for every edit."},
 {t:"One workload is overnight batch",correct:true,why:"Batch tolerates queues and discounted batch APIs — a completely different serving and cost profile from chat."},
 {t:"A tenant prefers a different code editor",why:"Irrelevant to platform design. Requirements are about workloads, data and change patterns."}]},
{type:"tf",topic:"prod discipline",q:"A one-line prompt fix applied directly in production is acceptable if it's logged in Slack afterwards.",answer:false,
 why:"The registry must describe reality or it's fiction. Hand edits outside the promotion path make the next incident undebuggable — 'small wording change' opens half of all AI incident reviews. Prod is read-only to humans; every change goes through promotion."},
{type:"mc",topic:"manifests",q:"Why does the release manifest store a content hash of the prompt, not just a file path?",
 options:[
 {t:"The path can point to a file someone later edits; the hash proves exactly what text was live.",correct:true,why:"Immutability is the point. During an incident you need proof of what was served, not a pointer to whatever the file says now."},
 {t:"Hashes make the prompt load faster.",why:"Performance is irrelevant here."},
 {t:"Hashes encrypt the prompt.",why:"A hash is a fingerprint, not encryption — anyone with the file can verify it."},
 {t:"Providers require hashes.",why:"No — it's your own audit discipline."}]},
{type:"multi",topic:"registry",q:"Which questions must the registry answer instantly? Select all that apply.",
 options:[
 {t:"What is live for this capability in this environment right now?",correct:true,why:"The first question of every incident."},
 {t:"What is the full release history, with who promoted and when?",correct:true,why:"Attribution and audit."},
 {t:"What eval evidence justified this release?",correct:true,why:"Every prod config should carry its passing run."},
 {t:"What changed between two releases?",correct:true,why:"The diff turns an open-ended investigation into a one-variable problem."},
 {t:"Which team member wrote the best prompts this quarter?",why:"Not a registry concern — that's performance review theatre, not operations."}]},
{type:"mc",topic:"aliases",q:"Why must production never reference an unpinned alias like 'latest'?",
 options:[
 {t:"An alias is a pointer someone else can move — reintroducing the 'what was live on Tuesday?' problem.",correct:true,why:"Production references pinned versions. The registry is the only thing that moves, and it logs when it does."},
 {t:"Aliases are slower to resolve.",why:"Resolution speed isn't the issue; accountability is."},
 {t:"Aliases cost more.",why:"Price is per token, not per naming style."},
 {t:"'latest' models are always unstable.",why:"They may be fine — the problem is you can't reconstruct what served a given request."}]},
{type:"tf",topic:"eval sets",q:"The eval set is part of the versioned release evidence — a suite change means scores are no longer comparable to previous runs.",answer:true,
 why:"A score is only meaningful relative to the cases and graders that produced it. Add ten easy cases and scores rise while meaning nothing. Eval sets get versions and changelogs like everything else in the tuple."},
{type:"mc",topic:"scope",q:"Your tenants all consume API models and change prompts weekly. Which platform component should you NOT build first?",
 options:[
 {t:"A model training pipeline.",correct:true,why:"Nobody trains. Build where the change velocity is: versioned releases, eval gates, promotion flow. The non-goals section of the design doc exists to kill this kind of speculative work."},
 {t:"A release manifest format.",why:"This is exactly the first thing to build."},
 {t:"An eval-gated promotion path.",why:"Prompts changing weekly is the demand signal for this."},
 {t:"A registry answering current/history/evidence/diff.",why:"Core from day one — it can be a git repo plus a script."}]},
{type:"short",topic:"design doc",q:"Your platform design doc says 'we will version prompts'. Rewrite that line so it's precise enough to be disagreed with, and explain why precision matters here.",
 model:"Something like: 'Prompts, model ids, parameters and tool schemas are versioned together in release manifests with content hashes. PMs may edit candidates in dev; promotion to staging requires a passing run of the capability's versioned eval suite against the production model id; promotion to prod requires approval from a named engineer for tier-1 capabilities. Prod is read-only to humans.' Precision matters because vague statements get nods and then get violated the first busy week — the precise version forces the argument about who may promote and what gates apply to happen now, in a document, rather than during an incident.",
 rubric:["Names the full tuple, not just prompts","Specifies gates and who may promote","Includes the prod read-only rule","Explains that precision surfaces disagreement early"]}
]);
