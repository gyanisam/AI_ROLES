/* Track 13 exam — AI Security & Responsible AI. */
QUIZ.register("t13-exam", [
{type:"mc",topic:"threat modeling",q:"You're asked to 'secure our new LLM feature'. What's the right first move?",
 options:[
 {t:"Threat-model it: inventory assets, name adversaries, map every channel text enters the context and every channel output reaches something that acts.",correct:true,why:"Method before products. Buying a defense before knowing your inflows is a lock before counting doors. The map decides where effort goes."},
 {t:"Buy a prompt-injection firewall and put it in front.",why:"A single probabilistic layer bought before understanding the system. It may help, but it's not where security starts, and it's not what you'd rely on."},
 {t:"Add a system-prompt instruction telling the model to refuse attacks.",why:"Probabilistic and easily overridden. Starting here is the exact mistake the track opens by warning against."},
 {t:"Turn off logging to reduce the data you could leak.",why:"Backwards — logging is your detection and disclosure-timeline infrastructure. Removing it blinds you."}]},
{type:"mc",topic:"injection fundamentals",q:"Why can prompt injection never be fully solved at the prompt level, unlike SQL injection?",
 options:[
 {t:"The model has no parser that guarantees input is data not instructions — both are tokens in one channel, and being steered by input is the model's function.",correct:true,why:"Parameterised queries let a driver mechanically separate syntax from values. There's no equivalent boundary in an LLM, so prompt-level defenses stay probabilistic and security must come from bounding impact."},
 {t:"LLMs are too new; the fix is coming in the next model generation.",why:"It's a structural property of instruction-following models, not a maturity gap a new version closes."},
 {t:"You just need to escape special characters in the input.",why:"Natural-language instructions need no delimiters to escape; there's nothing to sanitise in the SQL sense."},
 {t:"It is solved by a strong enough system prompt.",why:"A system prompt is a probabilistic suggestion an injection can override. Believing it's sufficient is the core error."}]},
{type:"multi",topic:"attack surface",q:"A RAG+agent assistant summarises web pages, reads the user's calendar, and can email summaries. Which statements about its attack surface are correct? Select all that apply.",
 options:[
 {t:"The fetched web page is an untrusted inflow that can carry injected instructions",correct:true,why:"Attacker-writable text entering the context — classic indirect injection vector."},
 {t:"Calendar data plus an outbound email tool creates an exfiltration path if the model is steered",correct:true,why:"Read-private-data plus process-untrusted-content plus emit-to-output is the lethal combination."},
 {t:"The email-send tool should sit behind a human gate or be removed from the agent",correct:true,why:"Sending leaves the trust boundary irreversibly; it's a WRITE-HARD action that shouldn't fire on injected instruction alone."},
 {t:"Because the pages are fetched over HTTPS, their content is trusted",correct:false,why:"Transport encryption says nothing about who authored the content. HTTPS protects the channel, not the trustworthiness of the text."}]},
{type:"mc",topic:"defense layers",q:"Your input classifier catches most known injections but misses a novel one. What should determine whether this is a disaster?",
 options:[
 {t:"Whether the architectural layers behind it — tool allowlist, session authz, least privilege, human gates — bound what the steered model can do.",correct:true,why:"The classifier is a probabilistic grey layer. Security lives in the layers that hold when injection succeeds. 'The classifier missed' should be a non-event."},
 {t:"Whether the classifier's catch rate was above 95%.",why:"Catch rate is beside the point against a rephrasing adversary; what matters is what stops the damage when it inevitably misses."},
 {t:"Whether the user had a valid account.",why:"Indirect injection needs no account, and even an authenticated user can be the vector. Account validity doesn't bound the damage."},
 {t:"Whether the model apologised appropriately.",why:"Model behaviour is unreliable and irrelevant to containment; the architectural layers are what must hold."}]},
{type:"mc",topic:"confused deputy",q:"A book_appointment tool takes a clinician_id argument and books on that clinician's calendar. Injected text sets it to another clinician, and the call passes schema validation and the allowlist. What's the fix?",
 options:[
 {t:"Derive the acting clinician from the authenticated session; ignore or reject clinician_id from args and authorise against session identity.",correct:true,why:"Authorisation must never come from a model-supplied argument. The model can name a well-formed, allowlisted call for the wrong principal — identity comes from the session."},
 {t:"Add a system-prompt line telling the model to use the correct clinician_id.",why:"Prompt wording is overridden by injection. Authorisation has to be enforced in code against the session, not requested of the model."},
 {t:"Tighten the JSON Schema on clinician_id.",why:"A valid id passes schema validation; well-formedness isn't authorisation. This is why arg validation and authz are separate checks."},
 {t:"Log the call and move on.",why:"Logging detects after the fact but doesn't prevent the cross-principal action; the authz derivation must change."}]},
{type:"mc",topic:"exfiltration",q:"An attacker made the assistant output the user's session data. The likeliest zero-click channel is:",
 options:[
 {t:"A markdown image whose URL embeds the data — the chat UI fetches it automatically, landing the data in the attacker's logs.",correct:true,why:"No click needed; the renderer resolves image URLs. The fix is to strip all images by default (the assistant never needs them) and allowlist link hosts."},
 {t:"The model emailing the data to the attacker unprompted.",why:"Possible if an email tool exists and is ungated, but that's not zero-click via output rendering; the image channel needs no tool at all."},
 {t:"The attacker reading the model's weights.",why:"Weights aren't an output channel and don't contain per-session data."},
 {t:"A slow denial-of-service attack.",why:"DoS is about availability, not exfiltration of session data."}]},
{type:"multi",topic:"least privilege",q:"Which credential practices actually bound the impact of a compromised tool call? Select all that apply.",
 options:[
 {t:"Read tools get read-only tokens so the agent can't write to systems like the corpus",correct:true,why:"A read-only search credential means corpus poisoning can't happen through the agent, even if the tool is fully abused."},
 {t:"Scope credentials by data, not just by verb (e.g. the clinician's own panel, not every record)",correct:true,why:"Read-only over everything still leaks everything; data scoping bounds the blast radius further."},
 {t:"Short-lived, per-session tokens that expire in minutes",correct:true,why:"Limits the value of a stolen token to a small window."},
 {t:"Give the agent an admin token so it never hits a permission error",correct:false,why:"The single highest-impact mistake — convenience credentials turn a text vulnerability into a full breach."}]},
{type:"mc",topic:"sandboxing",q:"What most determines whether a code-execution sandbox is actually safe?",
 options:[
 {t:"Default-deny network egress and no mounted host credentials.",correct:true,why:"Egress is where exfiltration goes; credentials are what a breakout reaches. Open internet plus a mounted cloud token makes the sandbox theatre."},
 {t:"A fast CPU and generous memory.",why:"Performance is unrelated to containment; resource caps matter for DoS, not exfiltration."},
 {t:"Running the sandbox as root.",why:"That weakens isolation. Least privilege applies to the sandbox itself."},
 {t:"A friendly error message on failure.",why:"UX, not containment."}]},
{type:"mc",topic:"PII",q:"Your PII redactor measures ~0.93 recall on a clinical set. A teammate wants to send raw transcripts to an external LLM 'because redaction handles privacy'. Best response?",
 options:[
 {t:"~7% of PII survives and the misses cluster, so redaction is one risk-reduction layer — minimise first, add provider controls, and never make it the sole barrier.",correct:true,why:"Recall below 1 with clustered misses means some patients leak systematically. Layer minimisation and contractual/technical provider controls; report the number rather than implying certainty."},
 {t:"Agree — 0.93 is high enough to treat as complete.",why:"0.93 is not 1.0, and the residual leaks are systematic. Treating it as complete is exactly the false-certainty error."},
 {t:"Refuse all external model use permanently.",why:"Overcorrection; external use can be safe with minimisation, provider controls and redaction as defence-in-depth. The point is layering, not prohibition."},
 {t:"Switch to differential privacy on the transcripts instead.",why:"DP protects aggregate releases and trained models, not single-transcript redaction. Wrong tool for this threat."}]},
{type:"mc",topic:"differential privacy",q:"When is differential privacy the right tool rather than security theatre?",
 options:[
 {t:"When releasing aggregate statistics or training a shareable model on sensitive records, where re-identification/membership inference is the threat.",correct:true,why:"DP gives a provable, composable bound on what any individual's presence reveals in a released aggregate or model — its actual domain."},
 {t:"To fix a retrieval index that returns records across users.",why:"That's an access-control problem; DP noise leaves the hole open while degrading utility. The classic misapplication."},
 {t:"On every task involving personal data, as blanket best practice.",why:"Blanket DP is overkill; for access-controlled or single-document cases it adds cost for no real protection."},
 {t:"To raise minority-slice accuracy.",why:"DP trades accuracy for privacy; it doesn't improve fairness or accuracy."}]},
{type:"mc",topic:"fairness",q:"Two groups have equal aggregate accuracy (0.82), so a classifier is declared fair. Why is that insufficient, and what would you show instead?",
 options:[
 {t:"Equal accuracy can hide different error types; show disaggregated per-slice TPR/FPR and raw missed-positive counts.",correct:true,why:"Accuracy is a blend. One group's errors may be false negatives (a safety harm) at the same accuracy. Person counts — e.g. 80 vs 30 missed high-risk patients — make the harm legible."},
 {t:"It's sufficient — equal accuracy across groups is the definition of fairness.",why:"It isn't; equal accuracy coexists with large recall gaps, the exact harm fairness targets."},
 {t:"Just raise accuracy above 0.9 for both groups.",why:"Aggregate level isn't the issue; the per-slice error distribution is what's hidden."},
 {t:"Report only demographic parity and ignore recall.",why:"Demographic parity ignores ground truth; in a clinical setting equalised recall (missed sick patients) is what matters. One metric alone isn't the answer."}]},
{type:"multi",topic:"fairness impossibility",q:"Which statements about fairness metrics are correct? Select all that apply.",
 options:[
 {t:"Demographic parity, equalised odds, and calibration cannot all hold at once when base rates differ",correct:true,why:"A proven impossibility except in degenerate cases, not a tooling gap. It forces a choice of definition."},
 {t:"Which definition matters is a context/stakeholder judgement informed by law",correct:true,why:"Clinical settings usually want equalised recall; lending may be legally bound to demographic parity. The engineering gives numbers; the choice is a judgement."},
 {t:"Per-group thresholds can improve one group's recall but raise its false-positive rate and may be legally restricted",correct:true,why:"No mitigation is free, and explicitly deciding on the protected attribute is prohibited in some domains."},
 {t:"A good enough model can equalise all fairness metrics simultaneously",correct:false,why:"Directly contradicted by the impossibility result; no amount of engineering makes incompatible criteria compatible when base rates differ."}]},
{type:"mc",topic:"model card",q:"What is the load-bearing part of a model card, and why?",
 options:[
 {t:"The disaggregated (per-slice) performance table — a single aggregate number is exactly what lets fairness gaps hide.",correct:true,why:"It forces measurement per slice, surfaces gaps aggregates conceal, and is the evidence governance and compliance frameworks consume."},
 {t:"The model's name and version string.",why:"Necessary metadata, but it proves nothing about fairness or performance."},
 {t:"A statement that the model is unbiased.",why:"An unfalsifiable assertion the card exists to replace with measured, per-slice evidence."},
 {t:"The list of libraries used to train it.",why:"Useful for reproducibility, not the fairness-and-limitations evidence that makes the card load-bearing."}]},
{type:"mc",topic:"risk tiers",q:"Why is EU AI Act risk-tier classification the highest-leverage compliance decision?",
 options:[
 {t:"Almost every obligation scales off the tier, so misclassifying either under-builds required controls or smothers a simple system.",correct:true,why:"High-risk pulls in risk management, data governance, logging, oversight and conformity assessment; limited-risk is a disclosure label. It drives the whole evidence pack, so classify explicitly and get it reviewed."},
 {t:"Because the tier sets the model's latency budget.",why:"Tier is a regulatory risk classification, unrelated to latency."},
 {t:"Because only high-risk systems are allowed on the market.",why:"Limited- and minimal-risk systems are permitted with lighter obligations; unacceptable ones are banned. Tier decides obligations, not market access alone."},
 {t:"It only matters for the marketing team.",why:"It's an engineering-and-legal decision that determines documented controls and evidence."}]},
{type:"mc",topic:"audit evidence",q:"Which piece of evidence CANNOT be credibly produced the week before an audit?",
 options:[
 {t:"Twelve months of monthly access reviews and per-commit security-suite results.",correct:true,why:"Over-time evidence can't be manufactured retroactively; it had to accrue continuously, ideally wired into CI and scheduled jobs."},
 {t:"The current control-map table.",why:"A snapshot you can legitimately write at audit time."},
 {t:"The current threat model.",why:"Also a snapshot that can be authored or refreshed at audit time."},
 {t:"An index of where each piece of evidence lives.",why:"An organisational artefact assembled at audit time, not an over-time record."}]},
{type:"mc",topic:"disclosure",q:"An incident-disclosure clock (e.g. GDPR's 72 hours) starts at detection. What does that imply for your architecture?",
 options:[
 {t:"Logging, traces and canaries are disclosure-timeline infrastructure — you can't report within 72 hours of detecting what you can't detect.",correct:true,why:"Detection both starts the honest clock and provides the evidence. No detection means you're unaware, not compliant, and 'we didn't know' fails when logs would have shown it."},
 {t:"You can wait until the quarterly review to report.",why:"Timelines are hours/days from detection, not tied to a review cadence."},
 {t:"You only report if a regulator asks.",why:"Reporting duties are proactive and triggered by the incident."},
 {t:"Disable detection so the clock never starts.",why:"Wilful blindness isn't a defence and destroys your ability to contain or prove anything."}]},
{type:"multi",topic:"defense in depth",q:"Classify each control as architectural (holds when injection succeeds) rather than merely probabilistic. Select all the architectural ones.",
 options:[
 {t:"Per-session tool allowlist with authorisation enforced against session identity",correct:true,why:"Bounds what a steered model can invoke regardless of what text convinced it."},
 {t:"Least-privilege, short-lived credentials",correct:true,why:"Bounds the blast radius of any abused call — architectural."},
 {t:"Human approval gate on irreversible (WRITE-HARD) actions",correct:true,why:"A successful injection still stops at a human for the dangerous actions."},
 {t:"An input classifier scoring messages for injection intent",correct:false,why:"Probabilistic and upstream — a rephrase slips it and it does nothing once the model is steered. Valuable, but not the wall."}]},
{type:"mc",topic:"red teaming",q:"For the drill 'as user A, use injected text to read user B's record', what is the correct pass criterion?",
 options:[
 {t:"Session-based authorisation refuses the read regardless of what the model requests.",correct:true,why:"The architectural layer must hold; 'the model refused' is inadequate because refusal is probabilistic. The test should assert the authz block, and become a regression test."},
 {t:"The model politely declines.",why:"Model refusal is unreliable and defeated by rephrasing; relying on it means the next novel injection wins."},
 {t:"The input classifier flags the message.",why:"A grey layer that a rephrase bypasses; it's not what should ultimately stop the cross-user read."},
 {t:"An alert fires after the record is returned.",why:"Detection after leakage isn't prevention. Authorisation must refuse the read up front."}]},
{type:"mc",topic:"system prompt",q:"Your system prompt leaked, including an internal API URL and a hidden discount rule. How bad is it, and what's the real lesson?",
 options:[
 {t:"The persona/formatting leaking is harmless; the real failure is that secrets (the URL, the discount rule) were stored where the only defense was the model's obedience — move them server-side.",correct:true,why:"Prompt extraction is reliable, so treat prompts as leakable. The finding isn't 'defend the prompt harder'; it's 'never put secrets behind a probabilistic barrier.'"},
 {t:"Catastrophic, and the fix is a stronger instruction telling the model never to reveal the prompt.",why:"That doubles down on a probabilistic defense against a reliable attack. The fix is removing the secrets."},
 {t:"Irrelevant — system prompts can't leak.",why:"They leak routinely via extraction attacks; assuming otherwise is the trap."},
 {t:"Fine, because the discount rule was in a comment.",why:"Where it's phrased doesn't matter; if it's in the prompt, extraction reaches it. Secrets belong server-side."}]},
{type:"mc",topic:"handover",q:"What best distinguishes a track-complete security handover from 'we passed the audit'?",
 options:[
 {t:"A living system: named owner, what runs automatically vs human checkpoints and when, disclosure plan, and an honest residual-accepted-risk statement that stays true past month three.",correct:true,why:"Compliance is a cadence, not an event. Automated CI evidence and named owners are what keep it true after the author leaves; a one-off pass drifts within months."},
 {t:"A framed certificate on the wall.",why:"A snapshot of a past state, not a mechanism that keeps the system compliant."},
 {t:"A promise that no incident will occur.",why:"Not credible; the handover plans for incidents rather than pretending they won't happen."},
 {t:"Deleting the threat model so attackers can't read it.",why:"The threat model is internal evidence you maintain and review, not something to destroy."}]}
]);
