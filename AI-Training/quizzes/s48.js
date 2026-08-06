QUIZ.register("s48", [
{type:"mc",topic:"plugin layout",q:"Where does the plugin manifest go, and what else belongs alongside it?",
 options:[
 {t:"plugin.json inside .claude-plugin/ — and nothing else goes in that directory.",correct:true,why:"Component directories live at the plugin root. Putting skills/ or hooks/ inside .claude-plugin/ is the most common structural error and it fails silently."},
 {t:"plugin.json at the plugin root, with components in .claude-plugin/.",why:"Exactly reversed."},
 {t:"Both the manifest and all components inside .claude-plugin/.",why:"This is the mistake the docs specifically warn about — nothing loads and no error is shown."},
 {t:"plugin.json in ~/.claude/.",why:"The plugin root is the plugin's own directory, never ~/.claude/."}]},
{type:"mc",topic:"standalone vs plugin",q:"When should you convert a standalone .claude/ configuration into a plugin?",
 options:[
 {t:"When you want to share it — with a team, a community, or across your own projects.",correct:true,why:"Sharing is the entire reason the packaging exists. The docs' own advice is to start standalone for fast iteration and convert when you're ready to distribute."},
 {t:"As soon as you write a second skill.",why:"Count isn't the trigger. Ten personal skills in .claude/ are perfectly fine."},
 {t:"When the skill exceeds 500 lines.",why:"That's a signal to split into reference files, not to package."},
 {t:"Immediately — plugins are the recommended default.",why:"The docs recommend the opposite: standalone first for quick iteration."}]},
{type:"multi",topic:"components",q:"Which can a Claude Code plugin contain? Select all that apply.",
 options:[
 {t:"Skills, as <name>/SKILL.md under skills/",correct:true,why:"Model-invoked capability, namespaced under the plugin name."},
 {t:"Hooks, in hooks/hooks.json",correct:true,why:"Event handlers that run deterministically, which is what a skill can't do."},
 {t:"MCP servers, via .mcp.json at the plugin root",correct:true,why:"Started with the plugin — and one of the first things to audit before installing someone else's."},
 {t:"A trained model checkpoint",why:"Plugins distribute configuration, instructions and code — not weights."}]},
{type:"mc",topic:"namespacing",q:"Why are plugin skills always namespaced as /plugin-name:skill-name?",
 options:[
 {t:"To prevent collisions when multiple plugins ship a skill with the same name.",correct:true,why:"Collision becomes structurally impossible rather than a coordination problem. Registries that skipped this all regret it."},
 {t:"To make skills easier to type.",why:"It makes them longer. Namespacing costs convenience and buys correctness."},
 {t:"Because plugin skills load differently.",why:"They load the same way. The prefix is about identity, not mechanism."},
 {t:"To indicate the skill is untrusted.",why:"The prefix says where it came from, not whether to trust it."}]},
{type:"tf",topic:"marketplaces",q:"A plugin marketplace requires hosting a service that Claude Code queries.",answer:false,
 why:"A marketplace is one JSON file — .claude-plugin/marketplace.json — in a git repository. That's why a private team marketplace needs no infrastructure and inherits the repo's access control."},
{type:"mc",topic:"marketplace schema",q:"Which fields are required in marketplace.json?",
 options:[
 {t:"name, owner and plugins.",correct:true,why:"Everything else — description, version, metadata.pluginRoot — is optional. Each plugin entry then needs at least a name and a source."},
 {t:"name and plugins only.",why:"owner is required too; a catalog with no identifiable maintainer is a trust problem."},
 {t:"name, version and plugins.",why:"version is optional."},
 {t:"name, owner, plugins and $schema.",why:"$schema is optional and is ignored at load time — it's there for editor autocomplete."}]},
{type:"mc",topic:"skill vs hook",q:"You need a formatter to run after every file edit, without exception. Skill or hook?",
 options:[
 {t:"A hook — it fires on the matched event regardless of what the model decides.",correct:true,why:"'Without exception' rules out a skill. Skill discovery is model-driven and probabilistic; hooks are deterministic."},
 {t:"A skill, with strong wording like MUST run the formatter.",why:"Emphasis raises the probability, it doesn't make it a guarantee. If it must happen, don't route it through the model's judgement."},
 {t:"Either — they're equivalent.",why:"They offer fundamentally different guarantees, which is the whole distinction worth knowing here."},
 {t:"An MCP server.",why:"That exposes tools to call. It doesn't trigger on events."}]},
{type:"multi",topic:"security",q:"You're reviewing a community plugin before installing it. Which files matter most? Select all that apply.",
 options:[
 {t:"hooks/hooks.json — commands that run automatically on events",correct:true,why:"The highest-risk component: code that executes without anyone choosing to invoke it."},
 {t:".mcp.json — what external systems it connects to",correct:true,why:"Defines the network reach and the tools it hands the model."},
 {t:"bin/ — executables added to the Bash tool's PATH while enabled",correct:true,why:"Anything on PATH can shadow a command you meant to run."},
 {t:"README.md — it explains what the plugin does",why:"It states intent. Audit what the plugin does, not what its author says it does."}]},
{type:"mc",topic:"versioning",q:"You distribute a plugin via git and omit the version field. What happens?",
 options:[
 {t:"The commit SHA becomes the version, so every commit counts as a new version for your users.",correct:true,why:"Set an explicit version and bump it deliberately, or every push looks like a release."},
 {t:"The plugin won't install.",why:"version is optional."},
 {t:"It defaults to 1.0.0.",why:"No default is assigned; the SHA is used."},
 {t:"Users never receive updates.",why:"The opposite — they receive one on every commit."}]},
{type:"short",topic:"distribution",q:"Your platform team wants an internal registry for AI assets. What would you borrow from the plugin design, and why?",
 model:"Four things. Namespacing by default, so two teams shipping a 'review' asset is structurally fine rather than a coordination problem. Pinning to an immutable commit SHA, so a version means one exact thing and 'it worked yesterday' is diagnosable. A catalog that's just a JSON file in a git repo — no service to run, and access control is inherited from the repo, which matters more for adoption than it sounds. And reserved names, so nothing internal can impersonate an official source; that's a supply-chain control wearing a naming rule. What I wouldn't borrow is the assumption that packaging solves distribution — the metric is whether people install it, not whether I published it.",
 rubric:["At least three specific mechanisms","Explains the reason behind each, not just the feature","Mentions trust or supply chain","Notes that adoption is the real measure"]}
]);
