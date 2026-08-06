QUIZ.register("s35", [
  {
    type: "mc",
    topic: "Consuming SSE",
    q: "Why can't you use EventSource to consume your streaming chat endpoint?",
    options: [
      { t: "EventSource only supports GET — you need POST with a body and an auth header", correct: true, why: "So you use fetch with a ReadableStream and parse SSE frames manually. This is the first thing people try and it doesn't work." },
      { t: "EventSource doesn't support SSE", why: "It's the purpose-built SSE API — it just can't do POST." },
      { t: "EventSource is deprecated", why: "It isn't." },
      { t: "EventSource can't handle JSON payloads", why: "It handles them fine; the method restriction is the blocker." }
    ]
  },
  {
    type: "mc",
    topic: "Frame buffering",
    q: "Your stream parser throws intermittent JSON errors that are hard to reproduce. What's the likely bug?",
    options: [
      { t: "You're not buffering partial frames — a single read() can deliver half an SSE event", correct: true, why: "Split on the blank-line delimiter, keep the last incomplete piece in a buffer, and only process complete frames. This is the classic streaming bug." },
      { t: "The server is sending malformed JSON", why: "Possible, but the intermittent, hard-to-reproduce character points squarely at chunk boundaries." },
      { t: "The TextDecoderStream is corrupting the data", why: "It handles multi-byte characters correctly." },
      { t: "You need to increase the fetch timeout", why: "Unrelated to parse errors." }
    ]
  },
  {
    type: "mc",
    topic: "Trust",
    q: "Which UI feature most directly improves acceptance rate for a clinical assistant?",
    options: [
      { t: "Clickable citations that open the exact source chunk with the quoted span highlighted in context", correct: true, why: "Verification in two seconds means people use it; verification that requires re-reading the source document means they won't. Acceptance is usually a trust problem, not an accuracy one." },
      { t: "Faster token streaming", why: "Nice, but speed doesn't make an unverifiable answer usable." },
      { t: "A more polished visual design", why: "Helps perception marginally; doesn't address verification." },
      { t: "Longer, more detailed answers", why: "Often reduces trust — more to check, and length correlates with padding." }
    ]
  },
  {
    type: "tf",
    topic: "Showing uncertainty",
    q: "Hiding uncertainty makes an AI system appear more competent and therefore more trusted.",
    answer: false,
    why: "The opposite. A system that occasionally says it has no good source is believed when it does answer confidently. One that always sounds certain gets caught being confidently wrong once, and then nothing it says is trusted."
  },
  {
    type: "multi",
    topic: "Feedback design",
    q: "Which feedback mechanisms give genuinely useful signal? (Select all that apply.)",
    options: [
      { t: "An edit action where the user corrects the answer and reuses it", correct: true, why: "Highest signal available — the diff is the correction, and edit distance is an honest quality metric." },
      { t: "An optional free-text reason on thumbs-down", correct: true, why: "Names failure modes you'd never have guessed. Read these weekly." },
      { t: "Thumbs up/down alone", correct: true, why: "Low signal and biased toward complaints, but still worth having as a cheap trigger for investigation." },
      { t: "Feeding every thumbs-down into the golden set as a new case", correct: true, why: "The loop that stops the eval suite decaying into last year's problems." },
      { t: "A five-star rating with no comment field", why: "Even lower signal than thumbs, and users don't calibrate stars consistently." }
    ]
  },
  {
    type: "mc",
    topic: "Event ordering",
    q: "Why send the citations event before any token events?",
    options: [
      { t: "Sources render before the answer, so the user can start assessing credibility while text is still arriving", correct: true, why: "A small ordering decision with a measurable effect on trust — and worth locking with a test so it doesn't regress." },
      { t: "Tokens can't be rendered until citations exist", why: "No technical dependency." },
      { t: "It reduces total latency", why: "Same total time; different perceived experience." },
      { t: "The backend can't determine citations after generating", why: "It could, but retrieval happens first anyway." }
    ]
  },
  {
    type: "mc",
    topic: "The Stop button",
    q: "What does wiring an AbortSignal to a Stop button achieve beyond user control?",
    options: [
      { t: "It triggers the server's disconnect check, so generation halts and you stop paying for tokens nobody will read", correct: true, why: "Both halves matter. On a chat app where users abandon answers, this is recurring real money." },
      { t: "It clears the browser cache for that request", why: "Unrelated." },
      { t: "It rolls back the message in the database", why: "The message is saved on completion, not aborted retroactively." },
      { t: "It reduces memory usage in the frontend", why: "Marginal at best." }
    ]
  },
  {
    type: "mc",
    topic: "Accessibility",
    q: "How should streamed answer text be exposed to screen readers?",
    options: [
      { t: "In an aria-live=\"polite\" region, announcing the completed answer rather than every token", correct: true, why: "Announcing each token as it arrives makes the app completely unusable with assistive technology — a common and severe oversight." },
      { t: "With aria-live=\"assertive\" so it interrupts and is heard immediately", why: "Assertive interrupts the user constantly; polite is correct for non-urgent updates." },
      { t: "Announce every token as it arrives for real-time feedback", why: "This is the failure mode, not the goal." },
      { t: "Hide it from screen readers and provide a separate summary", why: "Excludes those users from the actual content." }
    ]
  },
  {
    type: "short",
    topic: "Diagnosing low acceptance",
    q: "Your assistant is 92% accurate but users override half its answers. How do you investigate?",
    model: "I'd treat it as an adoption problem rather than an accuracy one, because improving the model further probably won't move it. First, read the override reasons — which means the UI has to collect them, and if it doesn't, that's the first fix. Then look at edit diffs if we capture those, because what people actually change tells you more than what they say. The usual causes are verification friction, where checking the answer takes longer than doing the task manually, which clickable citations showing the quoted span in context fixes; workflow fit, where the output arrives in the wrong place or format for how they work; and undifferentiated confidence, where strong and weak evidence look identical so people learn to distrust everything. I'd also sit with three users and watch them use it without helping, noting every hesitation and re-read — twenty minutes of that usually beats a week of analysis. And I'd feed every override into the golden set, since they're free labelled failures.",
    rubric: [
      "Frames it as adoption/trust rather than model accuracy",
      "Reads override reasons and edit diffs",
      "Names verification friction, workflow fit and undifferentiated confidence as candidate causes",
      "Proposes direct observation of real users",
      "Feeds overrides back into evaluation"
    ]
  },
  {
    type: "mc",
    topic: "Framework choice",
    q: "When is plain JavaScript or HTMX the better choice over React here?",
    options: [
      { t: "For an internal tool where a backend team will maintain it and you don't need a rich live trace viewer", correct: true, why: "Fewer dependencies, no build step, easier maintenance. Choose React because you want the interactivity, not because it's expected." },
      { t: "Never — streaming requires a framework", why: "The plain-JS version is about twenty lines and works identically." },
      { t: "Only for prototypes that will be thrown away", why: "Plenty of production internal tools are served well by it." },
      { t: "When you need accessibility, which frameworks don't support", why: "Accessibility is achievable and neglectable in either." }
    ]
  }
]);
