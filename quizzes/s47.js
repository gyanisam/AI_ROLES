QUIZ.register("s47", [
{type:"mc",topic:"progressive disclosure",q:"What is loaded into context at startup for every installed Skill?",
 options:[
 {t:"Only the name and description from the YAML frontmatter — roughly 100 tokens.",correct:true,why:"This is the whole economic argument. Dozens of Skills cost about a paragraph, because nothing else loads until a description matches."},
 {t:"The entire SKILL.md body.",why:"That loads only when the Skill is triggered. If it loaded at startup there'd be no advantage over a system prompt."},
 {t:"Every file in the Skill directory.",why:"Bundled files cost nothing until read — that's the point of the filesystem model."},
 {t:"Nothing, until the user names the Skill explicitly.",why:"Discovery is automatic. Claude needs the metadata in context to match against a request."}]},
{type:"multi",topic:"descriptions",q:"What makes a Skill description effective? Select all that apply.",
 options:[
 {t:"It states both what the Skill does and when to use it",correct:true,why:"Two halves. Most weak descriptions have only the capability and never fire."},
 {t:"It's written in third person",correct:true,why:"The docs are explicit: the description is injected into the system prompt, and mixed point of view hurts discovery."},
 {t:"It includes the specific words a user would actually type",correct:true,why:"Matching happens against the user's request. Internal jargon the user wouldn't say means no match."},
 {t:"It's kept as short as possible",why:"You have 1,024 characters. Specificity beats brevity here — this is the one place to spend words."}]},
{type:"mc",topic:"scripts",q:"Why is bundling a validation script better than having Claude generate equivalent code each time?",
 options:[
 {t:"The script's source never enters context when it's executed — only its output does.",correct:true,why:"A 300-line validator costs you the tokens of 'Validation passed'. It's also identical on every run, which generated code is not."},
 {t:"Scripts run faster than generated code.",why:"Execution speed is the same; it's the same interpreter running the same logic."},
 {t:"Claude can't write validation code.",why:"It can. The advantages are cost, reliability and consistency, not capability."},
 {t:"Scripts don't count towards the 500-line guidance.",why:"True but incidental — reference files don't either. The context saving is the real reason."}]},
{type:"tf",topic:"references",q:"Reference files should link from SKILL.md to advanced.md to details.md, forming a hierarchy.",answer:false,
 why:"Keep references one level deep from SKILL.md. With nested references Claude may only preview the deep file — using something like head -100 — and act on incomplete information."},
{type:"mc",topic:"field rules",q:"Which Skill name is invalid?",
 options:[
 {t:"claude-helpers",correct:true,why:"'claude' is a reserved word in the name field, along with 'anthropic'. It would be rejected."},
 {t:"processing-pdfs",why:"Valid, and in the gerund form the docs recommend."},
 {t:"bigquery-analysis",why:"Valid — lowercase letters, numbers and hyphens only."},
 {t:"analyze-spreadsheets-2",why:"Valid. Numbers are allowed."}]},
{type:"multi",topic:"degrees of freedom",q:"For which tasks should a Skill give low freedom — one exact command, no variation? Select all that apply.",
 options:[
 {t:"A database migration that must run in a specific sequence",correct:true,why:"Fragile and order-dependent. This is the narrow-bridge case where improvisation causes real damage."},
 {t:"Repacking a document format where a wrong step corrupts the file",correct:true,why:"Consistency is critical and the failure isn't recoverable by retrying."},
 {t:"Reviewing code for quality issues",why:"An open field — context determines the best approach. Over-constraining makes the Skill brittle and worse than no Skill."},
 {t:"Deciding how to structure a research summary",why:"Judgement task. Give direction and let the model find the route."}]},
{type:"mc",topic:"surfaces",q:"You write a Skill that calls an internal HTTP API. Where will it NOT work?",
 options:[
 {t:"On the Claude API, which has no network access and no runtime package installation.",correct:true,why:"The sandboxed container is deliberately isolated. Check the runtime constraints before promising a Skill will work on a given surface."},
 {t:"In Claude Code.",why:"Skills there have the same network access as any program on the machine."},
 {t:"Anywhere — Skills can't make network calls at all.",why:"They can in Claude Code, and depending on settings on claude.ai."},
 {t:"On claude.ai only.",why:"Network access there varies by user and admin settings rather than being uniformly absent."}]},
{type:"tf",topic:"portability",q:"A Skill created in Claude Code is automatically available on claude.ai and through the API.",answer:false,
 why:"Custom Skills do not sync across surfaces. Claude Code Skills are filesystem-based, API Skills are uploaded through the Skills endpoints, and claude.ai Skills are uploaded as zips. Each is managed separately."},
{type:"mc",topic:"security",q:"What's the most important thing to check before installing a Skill from an unknown source?",
 options:[
 {t:"Every bundled file — especially anything fetching from external URLs, since that content can change after you audit it.",correct:true,why:"The Skill directs an agent that may have shell and file access. An external fetch is a supply-chain hole that your one-time review doesn't close."},
 {t:"That the description is well written.",why:"A well-written description is not evidence of good intent — if anything, a malicious Skill would have a good one so it triggers."},
 {t:"That SKILL.md is under 500 lines.",why:"A performance guideline, not a safety property."},
 {t:"That it uses forward slashes in paths.",why:"A portability convention."}]},
{type:"short",topic:"when not to use",q:"A colleague wants a Skill that guarantees every generated SQL query filters out test accounts. What do you tell them?",
 model:"A Skill can't guarantee it. Discovery is model-driven — it loads when the description matches, which is usually but not always — so 'every time' isn't something instructions can promise. I'd still write the Skill, because it makes the right behaviour the default and it's nearly free. But if the guarantee actually matters, the filter belongs somewhere deterministic: a validation script the Skill instructs Claude to run before executing anything, a hook, or better still a database view that has the filter baked in so the raw table isn't reachable. Same principle as authorisation belonging in the tool executor rather than the prompt.",
 rubric:["States clearly that a Skill cannot guarantee behaviour","Explains why — model-driven discovery","Still recommends writing it as a default","Proposes a deterministic enforcement point"]}
]);
