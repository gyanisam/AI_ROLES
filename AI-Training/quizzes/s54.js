QUIZ.register("s54", [
{type:"mc",topic:"latency budget",q:"Why is latency the dominant constraint in voice specifically?",
 options:[
 {t:"A conversational turn gap is around 200ms and people talk over you past roughly 800 — less than one frontier-model call.",correct:true,why:"It inverts the usual ordering: instead of maximising quality subject to a latency constraint, you fit the best quality you can into a fixed budget."},
 {t:"Speech models are slower than text models.",why:"STT and TTS are each around 150ms. The LLM turn is the expensive part."},
 {t:"Audio files are large.",why:"Streaming audio isn't a bandwidth problem at conversational scale."},
 {t:"Users are less patient on the phone.",why:"True-ish and vague. The specific number is what makes it a design constraint."}]},
{type:"mc",topic:"architecture",q:"Why is speech-to-speech usually wrong for a clinical voice assistant despite being faster and more natural?",
 options:[
 {t:"No intermediate transcript — so no audit trail, no text for the output guardrail, and nothing to evaluate.",correct:true,why:"In a regulated setting those aren't optional. You accept the cascaded pipeline's few hundred milliseconds and buy them back with streaming and a smaller model."},
 {t:"It's more expensive.",why:"Often cheaper, being one model instead of three."},
 {t:"It can't handle medical vocabulary.",why:"Vocabulary is a model-quality question that applies to both architectures."},
 {t:"It doesn't support interruption.",why:"Barge-in is a design problem in both architectures."}]},
{type:"multi",topic:"buying back latency",q:"Which changes reduce the time before a user hears something appropriate? Select all that apply.",
 options:[
 {t:"Stream TTS from the first complete sentence rather than waiting for the full generation",correct:true,why:"Most of the LLM time disappears perceptually. Chunk on sentence boundaries, not tokens."},
 {t:"Turn thinking off or to minimum",correct:true,why:"Hundreds of milliseconds to seconds, and deep reasoning doesn't fit the turn budget at any quality level."},
 {t:"Speak a short filler while a slow tool runs",correct:true,why:"Saves nothing in absolute terms and converts dead air into a natural pause. Vary it, and only for genuinely slow tools."},
 {t:"Increase max_tokens so the model doesn't get truncated",why:"Longer answers are worse for voice, not better, and it does nothing for time-to-first-audio."}]},
{type:"mc",topic:"STT errors",q:"What's the highest-severity voice-specific failure mode in healthcare, and its control?",
 options:[
 {t:"Silent transcription errors on numbers — 'fifty' heard as 'fifteen' — controlled by reading doses back for confirmation.",correct:true,why:"Nothing downstream can detect it and the consequence is a dosing error. Same principle as verifying quotes: check the input you can't trust rather than hoping."},
 {t:"The agent speaking too slowly.",why:"An annoyance, not a safety issue."},
 {t:"Background noise reducing transcription confidence.",why:"Real and usually visible in the confidence score — the dangerous errors are the confident wrong ones."},
 {t:"The user interrupting mid-answer.",why:"A design problem to handle, not a safety failure."}]},
{type:"tf",topic:"prompting",q:"A prompt that works well for the text assistant will work for the voice assistant.",answer:false,
 why:"A good text answer is a bad voice answer. Voice wants one or two sentences, no markdown, no lists, no citations read aloud — and the escape hatch needs rewriting for the ear, since 'NOT IN SOURCES' is fine on a screen and jarring out loud."},
{type:"mc",topic:"turn detection",q:"Why is silence-threshold turn detection inadequate on its own?",
 options:[
 {t:"Set it short and you interrupt people who pause mid-thought; set it long and every exchange feels sluggish.",correct:true,why:"There's no threshold that satisfies both, which is why semantic turn detection — asking whether the utterance sounds complete — is meaningfully better."},
 {t:"It requires too much CPU.",why:"It's cheap. The problem is that it's crude."},
 {t:"It doesn't work with streaming.",why:"It works fine with streaming."},
 {t:"It only works in quiet rooms.",why:"Noise makes it harder, but the core problem exists in a silent room too."}]},
{type:"multi",topic:"trust without an interface",q:"Voice removes citation chips and scrollback. What replaces them? Select all that apply.",
 options:[
 {t:"Offering the source aloud — 'that's from the 2026 diabetes guideline'",correct:true,why:"Provenance the user can act on, delivered in the only channel available."},
 {t:"Confirming before acting, and reading numbers back",correct:true,why:"Verification moves from the user's eyes to the conversation itself."},
 {t:"A narrow, declared scope so users know what it does and doesn't cover",correct:true,why:"Users can't tell which answers to trust unless the boundary is stated. An agent that attempts everything is worse than one with a narrow scope."},
 {t:"Speaking more confidently so users don't doubt the answer",why:"Manufacturing trust the system hasn't earned — the opposite of what a warm natural voice already risks."}]},
{type:"mc",topic:"scope",q:"What's the strongest design move for a voice agent that can't handle every question well?",
 options:[
 {t:"Answer the easy majority by voice and hand the rest to a screen with a spoken hand-off.",correct:true,why:"The voice agent's job includes knowing when not to be a voice agent. A hybrid beats an agent that attempts everything badly."},
 {t:"Use a bigger model so it can handle everything.",why:"Doesn't fit the latency budget, and the problem isn't only capability — some answers can't be verified by ear."},
 {t:"Refuse anything outside a whitelist of exact questions.",why:"Brittle and frustrating. Scope should be a domain, not a list."},
 {t:"Answer everything and add a disclaimer.",why:"A disclaimer doesn't help a user who can't tell which answers to trust."}]},
{type:"tf",topic:"evaluation",q:"A golden set of typed questions is adequate for evaluating a voice agent.",answer:false,
 why:"Real input has restarts, filler words, mumbling and transcription errors, and real output is judged on length and listenability — a correct four-paragraph answer is a bad voice answer. Evaluate on audio, or at minimum on transcripts with realistic errors baked in, with length and read-back checks in the criteria."},
{type:"short",topic:"privacy",q:"What privacy question does a voice interface raise that a screen doesn't, and what does it rule out?",
 model:"Everyone within earshot hears both the question and the answer. On a ward that means a voice assistant discloses to patients, visitors and staff who have no business hearing it — so anything patient-specific is off the table regardless of how good the authentication is, because the disclosure happens after the auth. That's what pushed the CareAssist voice line to guideline lookup only, with no patient data. It's a design constraint to establish before building, not a mitigation to add later, and it's the first thing a clinical safety reviewer will ask about.",
 rubric:["Identifies overhearing by third parties","Notes the disclosure happens after authentication","Draws a concrete scope conclusion","Frames it as an upfront constraint"]}
]);
