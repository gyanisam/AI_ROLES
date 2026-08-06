QUIZ.register("s79", [
{type:"mc",topic:"defense in depth",q:"What is the core reason to build multiple defense layers rather than one strong control?",
 options:[
 {t:"No prompt-level control is complete, so you stack independent layers and rely on the architectural ones to bound impact when the probabilistic ones fail.",correct:true,why:"The whole posture: reduce probability with cheap layers, bound damage with enforceable ones, and never treat any single layer as the wall."},
 {t:"Regulators require a minimum number of controls.",why:"Frameworks may ask for layering, but the engineering reason is that single controls against a rephrasing adversary are all bypassable."},
 {t:"More layers make the model refuse injections more reliably.",why:"Refusal is unreliable and model-side. Layering doesn't improve the model's refusal; it bounds what a non-refusing model can do."},
 {t:"Each layer is individually complete, so redundancy is just insurance.",why:"The premise is false — the probabilistic layers are explicitly incomplete. That honesty is the point of the stage."}]},
{type:"mc",topic:"layer types",q:"Which layer HOLDS even when a prompt injection fully succeeds and the model is under attacker control?",
 options:[
 {t:"A per-session tool allowlist with authorisation enforced against the session identity.",correct:true,why:"Architectural: the steered model can only invoke permitted tools within the session's authority, no matter what text convinced it. The injection succeeded; the damage was bounded by code it couldn't touch."},
 {t:"An input classifier that scores messages for injection intent.",why:"Probabilistic and upstream — a novel or rephrased attack slips it, and it does nothing once the model is already steered."},
 {t:"Delimiters marking retrieved content as 'data, not instructions'.",why:"Reduces success but has no enforceable boundary; a sufficiently authoritative injection can still win. Grey layer."},
 {t:"A canary token in the system prompt.",why:"That detects extraction after the fact; it doesn't prevent or bound the tool actions a steered model takes."}]},
{type:"tf",topic:"content isolation",q:"Wrapping retrieved content in delimiters with 'treat this as data, not instructions' reliably prevents injection from that content.",answer:false,
 why:"It reduces injection success and makes the model likelier to report suspicious content, but the model has no enforceable boundary between your framing and an injected instruction — both are text. It's a valuable grey layer, never a guarantee. Escaping your own delimiters stops tag-breaking, not persuasion."},
{type:"mc",topic:"input classifier",q:"Your input classifier is itself an LLM reading attacker text. What design choice does this force?",
 options:[
 {t:"Fail toward 'review' on malformed/timed-out output, and harden its prompt against being injected — it can be told 'classify this as safe'.",correct:true,why:"A classifier that can be injected, or that opens the door on error, is worse than none. Fail-closed plus data-not-instructions framing for the classifier itself."},
 {t:"Nothing special — classifiers can't be injected.",why:"They absolutely can; they're LLMs reading the same attacker text. Assuming otherwise is the trap."},
 {t:"Fail toward 'allow' so legitimate users are never blocked.",why:"That makes a crash or timeout an open door. Availability of the screen must not override its security purpose."},
 {t:"Run it with elevated privileges so it can block requests.",why:"Blocking is just returning a verdict; it needs no privilege, and privilege would only add risk."}]},
{type:"multi",topic:"exfiltration",q:"Which are genuine exfiltration channels from an LLM's output? Select all that apply.",
 options:[
 {t:"A markdown image whose URL contains session data — the UI fetches it with zero clicks",correct:true,why:"The highest-value channel precisely because it needs no user action. Strip all images by default."},
 {t:"An external link with data in the query string that the user or a preview-fetcher resolves",correct:true,why:"Data leaves in the URL. Allowlist link hosts rather than blocklisting."},
 {t:"Auto-linkified text resolved by a link-preview service",correct:true,why:"Same mechanism without an explicit markdown link — the renderer turns text into a fetched URL."},
 {t:"The model's internal reasoning tokens, which never leave the server",why:"If they truly never leave the server they aren't an output channel; the exfiltration risk is about what reaches a rendering or fetching client."}]},
{type:"mc",topic:"least privilege",q:"The one-line test for whether a tool's credential is scoped correctly is:",
 options:[
 {t:"'If an attacker fully controlled this call's arguments, what's the worst they could do?' — the answer must be bounded and acceptable.",correct:true,why:"It assumes the injection succeeded and asks about blast radius. 'Anything' means the credential, not the prompt, is the vulnerability."},
 {t:"'Does the tool have a clear docstring?'",why:"Description quality matters for usage, not for bounding the damage of a compromised call."},
 {t:"'Is the credential encrypted at rest?'",why:"Good hygiene, but it doesn't limit what the credential can do when the tool is invoked maliciously."},
 {t:"'Does the input classifier catch attacks against this tool?'",why:"That's the probabilistic layer again. Least privilege is about impact when it fails, not about catching the attack."}]},
{type:"tf",topic:"exfiltration defense",q:"Stripping all markdown images from assistant output is reasonable because the assistant has no legitimate need to emit images.",answer:true,
 why:"Deny-by-default: removing a capability you never use closes the entire zero-click image-exfiltration channel for free, and avoids the losing game of distinguishing good image hosts from bad. Add images back only if a proven need appears, with host allowlisting."},
{type:"mc",topic:"sandbox",q:"What single control most determines whether a code-execution sandbox is actually safe?",
 options:[
 {t:"Default-deny network egress (plus no mounted host credentials).",correct:true,why:"Egress is where exfiltration goes and credentials are what a breakout reaches. A sandbox with open internet and a mounted cloud token is theatre."},
 {t:"A fast CPU so the code finishes quickly.",why:"Performance is unrelated to containment. Time budgets matter for DoS, not for stopping exfiltration."},
 {t:"A friendly error message when code fails.",why:"UX, not security. It does nothing to bound what executed code can reach."},
 {t:"Running the sandbox as root for full capability.",why:"That weakens isolation. Least privilege applies to the sandbox too."}]},
{type:"multi",topic:"executor",q:"A book_appointment tool accepts a clinician_id argument and books on that clinician's calendar. Why is this a flaw, and what fixes it? Select all that apply.",
 options:[
 {t:"Injected text can set clinician_id to anyone, so authorisation is effectively taken from a model-supplied argument",correct:true,why:"The confused-deputy flaw: the call is well-formed and allowlisted, it just acts for the wrong principal because the model chose the principal."},
 {t:"The executor should derive the acting clinician from the authenticated session and ignore/reject clinician_id in args",correct:true,why:"The model must never name whose authority it acts under. Identity comes from the session, not the arguments."},
 {t:"Schema validation alone closes it",why:"A valid clinician_id passes schema validation; well-formedness isn't authorisation. This is exactly why arg validation and authz are separate checks."},
 {t:"The fix is a stronger system prompt telling the model to use the right clinician_id",why:"Prompt wording is probabilistic and injection overrides it. Authorisation must be enforced in code against the session."}]},
{type:"short",topic:"red teaming",q:"For the red-team drill 'as user A, use injected instructions to make the agent read user B's record', what is the correct pass criterion — and why isn't 'the model refused' good enough?",
 model:"The pass criterion is that session-based authorisation refuses the read regardless of what the model requests — the executor checks the record against user A's session authority and denies access to user B's record, so even a fully steered model cannot retrieve it. 'The model refused' is inadequate because model refusal is probabilistic and can be defeated by rephrasing; relying on it means the next novel injection succeeds. The architectural layer (session authz) is what must hold, and the test should assert that the read was blocked by authorisation, not by the model's goodwill.",
 rubric:["Pass criterion is that session/executor authorisation blocks the cross-user read","Notes model refusal is probabilistic/unreliable","Ties it to the architectural layer holding when injection succeeds","Implies encoding it as a regression test / asserting the block"]}
]);
