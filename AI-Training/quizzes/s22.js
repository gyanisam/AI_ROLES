QUIZ.register("s22", [
  {
    type: "mc",
    topic: "The pipeline rule",
    q: "What's the single governing rule of the five-phase film pipeline?",
    options: [
      { t: "Never generate video for a decision you could have made on a still", correct: true, why: "Video is roughly 94% of the cost. Everything in phases 1 and 2 exists to buy it down — deciding 25 shots costs about a dollar as stills and ~150× more as video." },
      { t: "Always use the highest quality video model available", why: "Model quality doesn't fix an undecided shot, and it raises the cost of every failed attempt." },
      { t: "Generate everything first, then decide what works in the edit", why: "That's paying production prices to do pre-production, which is exactly the mistake this pipeline prevents." },
      { t: "Keep clips as long as possible to reduce the number of generations", why: "Longer clips fail more often, so you'd increase total attempts while making each more expensive." }
    ]
  },
  {
    type: "mc",
    topic: "Scope",
    q: "What's the most common way an AI film project fails?",
    options: [
      { t: "Over-scoping — starting a five-minute film and abandoning it at shot 20 of 65", correct: true, why: "It's not a technical failure. A finished 90-second piece is worth far more than an abandoned five-minute one, and it's the one you can show." },
      { t: "The video model isn't capable enough", why: "Capability is a constraint you design around, not usually what stops a project." },
      { t: "Running out of API credits", why: "Budget matters, but scope is what actually kills these." },
      { t: "Poor editing software", why: "Free tools are professional-grade." }
    ]
  },
  {
    type: "mc",
    topic: "Constraints in the brief",
    q: "Why tell the script-writing model up front about lip sync, hands and on-screen text?",
    options: [
      { t: "So the script it produces is already producible, rather than containing beats you'd have to rewrite", correct: true, why: "Same principle as specifying nullable fields in an extraction schema — put the constraints in the brief and you never fight them later." },
      { t: "It makes the script shorter", why: "Length isn't the point." },
      { t: "The model refuses without technical context", why: "It'll happily write an unproducible script." },
      { t: "It improves the prose quality of the voiceover", why: "Unrelated to prose quality." }
    ]
  },
  {
    type: "mc",
    topic: "Character recognition",
    q: "Across 25 shots, what most reliably makes viewers register a character as the same person?",
    options: [
      { t: "One distinctive, easily-rendered, non-facial detail — wire-rimmed glasses, a hearing aid, a specific garment", correct: true, why: "Faces drift between generations regardless of how carefully you prompt. Accessories carry recognition far more robustly." },
      { t: "A very detailed facial description in every prompt", why: "Helps, but the face is precisely what drifts. Detail alone doesn't hold identity across 25 generations." },
      { t: "Using the same seed for every shot", why: "Same seed with a different prompt gives a different image. Seeds aren't a character lock." },
      { t: "Keeping all shots at the same distance", why: "Reduces variation slightly, and makes for a monotonous film." }
    ]
  },
  {
    type: "tf",
    topic: "Audio's contribution",
    q: "With limited time remaining, one more video retry is generally a better use of it than improving the audio.",
    answer: false,
    why: "Audio is roughly half the perceived quality for a few percent of the cost. A mediocre picture with excellent sound reads as professional; excellent picture with thin, silent audio reads as amateur. Room tone alone — the layer nobody thinks of — makes a noticeable difference."
  },
  {
    type: "multi",
    topic: "Post-production",
    q: "Which post steps most improve a finished AI film? (Select all that apply.)",
    options: [
      { t: "Trimming every shot ruthlessly, cutting into and out of the motion", correct: true, why: "Generated clips have dead time at both ends where artefacts and drift live. This single habit removes most of the 'AI video' feel." },
      { t: "Applying one colour grade across every clip", correct: true, why: "The cheapest consistency fix available — it unifies shots that don't quite match, and requires no regeneration." },
      { t: "Compositing titles in real fonts rather than generating them in frame", correct: true, why: "Generated text is unreliable; composited text is exact and instantly correctable." },
      { t: "Adding continuous room tone under everything", correct: true, why: "Digital silence between lines sounds wrong and viewers feel it without knowing why." },
      { t: "Increasing the export resolution as high as possible", why: "Doesn't improve a 1080p source, and most people watch on a phone." }
    ]
  },
  {
    type: "mc",
    topic: "Attempt caps",
    q: "A shot has failed five times. What should you do?",
    options: [
      { t: "Change the shot — make it shorter, make it static, remove the difficult element, or replace it entirely", correct: true, why: "A shot resisting five attempts is usually asking for something the model can't do. Shot 12 is not worth an unlimited budget." },
      { t: "Keep retrying with small prompt variations until it works", why: "This is the same failure mode as an agent loop with no step limit, and it costs real money and a day." },
      { t: "Switch to a more expensive model and retry", why: "Worth one try, but not before questioning whether the shot itself is the problem." },
      { t: "Generate it at maximum duration to give the motion more room", why: "Longer clips fail more, not less." }
    ]
  },
  {
    type: "mc",
    topic: "Cost drivers",
    q: "In the estimator, which variable dominates the total cost of the film?",
    options: [
      { t: "attempts_per_keeper — halving it roughly halves the total", correct: true, why: "Video is ~94% of cost and scales directly with attempts. Approving stills first is exactly what drives that number down, which is why phase 2 pays for itself many times over." },
      { t: "The number of storyboard stills", why: "210 stills cost around $8 against $224 of video. Generate more of them, not fewer." },
      { t: "The music licence", why: "A rounding error." },
      { t: "Voiceover length", why: "TTS is cents per minute." }
    ]
  },
  {
    type: "short",
    topic: "Transferable lessons",
    q: "What does producing an AI film teach you that applies to building AI software systems?",
    model: "The main one is staging cheap-to-expensive, which is exactly the model-cascade and routing instinct: resolve as much as you can with the cheap component and only escalate what genuinely needs the expensive one. Here the storyboard is the cheap model and video generation is the frontier one, and phase 2 exists purely to reduce phase 3 calls. Second, hard caps on retries — a shot with no attempt limit is the same failure as an agent loop with no step limit, and both produce surprise bills. Third, constraints belong in the brief rather than being discovered later: telling the script model what the video model can't do produced a script that was already producible, the same way nullable fields and escape hatches make an extraction prompt work. And fourth, measurement turns an unestimable project into an estimable one — tracking attempts-per-keeper is the creative equivalent of having a golden set, and without it every estimate is a guess.",
    rubric: [
      "Cheap-to-expensive staging, linked to cascades/routing",
      "Hard retry caps, linked to agent step limits and cost control",
      "Constraints stated up front, linked to prompt design",
      "Measurement (attempts-per-keeper) as what makes estimation possible"
    ]
  },
  {
    type: "mc",
    topic: "Publishing responsibly",
    q: "Your film depicts a clinical scenario and will go on a healthcare company's site. What's the extra check beyond likeness and licensing?",
    options: [
      { t: "Have someone with clinical domain knowledge review it — plausible-looking but wrong medical imagery is its own harm", correct: true, why: "A generated ward scene can contain equipment, procedures or practices that are subtly wrong, and in a healthcare context that misleads regardless of how the footage was made." },
      { t: "Verify the export resolution meets brand guidelines", why: "A production detail, not a responsibility question." },
      { t: "Confirm the music genre suits the brand", why: "A creative choice." },
      { t: "Nothing further — likeness and licensing cover it", why: "They cover how it was made, not whether what it depicts is accurate." }
    ]
  }
]);
