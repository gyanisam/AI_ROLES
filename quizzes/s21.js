QUIZ.register("s21", [
  {
    type: "mc",
    topic: "Camera specification",
    q: "What single change most improves the professional quality of AI-generated video?",
    options: [
      { t: "Explicitly specifying the camera movement — including writing 'static locked-off shot' when you want none", correct: true, why: "Left unspecified, models add drifting motion because much of their training footage moves. That queasy floating zoom is the signature of a blank camera slot." },
      { t: "Generating at the highest available resolution", why: "Costs more and fixes nothing about motion quality." },
      { t: "Using longer, more detailed prompts overall", why: "Length isn't the variable — the specific missing slot is." },
      { t: "Increasing the clip duration so the motion has room", why: "The opposite: every artefact worsens with duration." }
    ]
  },
  {
    type: "mc",
    topic: "Image-to-video",
    q: "Why animate from an approved still rather than generating from text, for any shot with a recurring character?",
    options: [
      { t: "It reduces the uncertain variables from five to one — composition, character, lighting and style are already locked, so only the motion is unknown", correct: true, why: "At minutes per attempt, cutting the number of things that can go wrong is the whole game." },
      { t: "Image-to-video is cheaper per second", why: "Pricing is generally the same. The saving comes from needing fewer attempts." },
      { t: "Text-to-video can't produce people", why: "It can — it just can't produce the same person twice." },
      { t: "It produces longer clips", why: "Duration limits are the same either way." }
    ]
  },
  {
    type: "mc",
    topic: "Artefacts",
    q: "A shot keeps producing morphing faces and warping objects. What's the most reliable fix?",
    options: [
      { t: "Ask for less — slower and simpler motion, a shorter clip, fewer subjects in frame", correct: true, why: "Nearly every video artefact worsens with more movement, more duration and more complexity. A two-second static shot that works beats a six-second orbit that doesn't." },
      { t: "Add 'no morphing, no warping' to the prompt", why: "Negative instructions don't reliably suppress a structural limitation of the model." },
      { t: "Generate at higher resolution", why: "Upscales the artefact." },
      { t: "Increase the clip length so the motion is smoother", why: "Makes it substantially worse." }
    ]
  },
  {
    type: "mc",
    topic: "Cross-shot consistency",
    q: "Who is responsible for making shot 7 look like it belongs in the same film as shot 1?",
    options: [
      { t: "You are — a video model keeps one clip internally coherent and has no memory of previously generated clips", correct: true, why: "This is an engineering problem: approved stills, a locked style block, last-frame chaining, and one colour grade across everything in the edit." },
      { t: "The model, provided you use the same prompt", why: "The same prompt gives a different result each time; there's no cross-generation memory." },
      { t: "The model, provided you use the same seed", why: "Seeds don't transfer identity across different prompts or shots." },
      { t: "Nobody — minor inconsistency is unavoidable and viewers don't notice", why: "Viewers notice character drift immediately, even if they can't articulate it." }
    ]
  },
  {
    type: "tf",
    topic: "Dialogue",
    q: "For a short film with a speaking character, generating on-camera dialogue with lip sync is the straightforward approach.",
    answer: false,
    why: "Lip sync is among the weakest areas of current video generation. The reliable design is voiceover over B-roll and reaction shots — which is also how a great deal of real documentary and explainer film is made anyway."
  },
  {
    type: "multi",
    topic: "Planning economics",
    q: "Which planning decisions follow from video costing minutes per attempt and being priced per second? (Select all that apply.)",
    options: [
      { t: "Settle script, character design and shot composition on cheap images first", correct: true, why: "Every decision made on a $0.04 image instead of a video generation saves minutes and money." },
      { t: "Budget three to five attempts per shot rather than one", correct: true, why: "One attempt per shot is the estimate that wrecks timelines. Measure your own attempts-per-keeper." },
      { t: "Keep a shot log recording seeds and what failed", correct: true, why: "Otherwise you repeat failures and lose the seed that worked." },
      { t: "Draft at low resolution and upscale only the keepers", correct: true, why: "Same discipline as image work, and it matters more because unit costs are higher." },
      { t: "Generate long continuous takes to reduce the number of generations", why: "Longer clips fail more often, so you'd increase total attempts while making each one more expensive." }
    ]
  },
  {
    type: "mc",
    topic: "Camera movements",
    q: "Why avoid 'slow dolly in while panning left and tilting up' in a single shot?",
    options: [
      { t: "Generated video handles one clean movement far better than a combination — stacking them produces incoherent motion", correct: true, why: "One shot, one idea, one movement. Real cinematography combines movements deliberately and sparingly; models don't manage it at all." },
      { t: "Longer prompts are truncated", why: "Not a length problem." },
      { t: "Each movement type costs extra", why: "Pricing is by duration, not by instruction complexity." },
      { t: "Pan and tilt are mutually exclusive terms", why: "They're distinct movements that can genuinely be combined in real filming — the model just can't do it." }
    ]
  },
  {
    type: "mc",
    topic: "Last-frame chaining",
    q: "What does using shot A's final frame as shot B's first frame achieve?",
    options: [
      { t: "The character and setting cannot drift across the cut, because shot B starts from exactly where shot A ended", correct: true, why: "The strongest continuity tool available where the model supports it." },
      { t: "It halves the generation cost of shot B", why: "No pricing effect." },
      { t: "It allows unlimited clip length", why: "Each clip still has its own duration limit." },
      { t: "It automatically matches the colour grade", why: "Helps, but grading is still applied across everything in the edit." }
    ]
  },
  {
    type: "short",
    topic: "Estimating a project",
    q: "You're asked how long a 90-second AI-generated explainer will take. What do you need to know first, and how do you answer?",
    model: "I'd want my attempts-per-keeper figure before quoting anything, because that's the number the whole estimate turns on and it varies by model and by how demanding the shots are. Assuming roughly 4-second shots, 90 seconds is around 22 shots. At three to five attempts each that's 70 to 110 generations, and at a few minutes apiece that's several hours of pure waiting, spread across a couple of days. But the generation isn't the bulk of the work — the script, shot list, character design and approving a still for every shot come first, and that's where the time actually goes. I'd give a range rather than a number, state the assumptions explicitly, and flag the two things that would blow it: shots involving hands or physical interaction, and any requirement for on-camera dialogue, which I'd want to design out early by using voiceover.",
    rubric: [
      "Asks for / references an attempts-per-keeper figure",
      "Works from shot count × attempts × time per attempt",
      "Notes that pre-production (stills, shot list) dominates the effort",
      "Gives a range with stated assumptions rather than a single number",
      "Flags the specific risks that would blow the estimate"
    ]
  },
  {
    type: "mc",
    topic: "Draft and finish",
    q: "What's the right order for resolution and frame rate in a video pipeline?",
    options: [
      { t: "Generate low and cheap while deciding the shot, then upscale and interpolate only the keepers", correct: true, why: "You're choosing motion and composition during drafting, not admiring detail. Finishing only the shots that survive is far cheaper." },
      { t: "Generate at maximum resolution and frame rate from the start", why: "You'd pay full price for every rejected attempt — and most attempts are rejected." },
      { t: "Generate at maximum resolution but low frame rate", why: "Half the wrong optimisation; resolution is the expensive part while drafting." },
      { t: "Resolution doesn't affect generation cost", why: "It generally does, and it affects generation time too." }
    ]
  }
]);
