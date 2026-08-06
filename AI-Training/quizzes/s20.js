QUIZ.register("s20", [
  {
    type: "mc",
    topic: "Prompt vocabulary",
    q: "Why does '85mm, f/1.4, backlit, golden hour' work better than 'beautiful, masterpiece, ultra detailed'?",
    options: [
      { t: "The models learned from captioned photographs, so photography terms correspond to a consistent real visual property", correct: true, why: "Thousands of images captioned '85mm f/1.4' genuinely share a look. 'Masterpiece' doesn't map to anything visually consistent." },
      { t: "Technical terms are given higher weight by the model", why: "No special weighting — they're just more informative tokens." },
      { t: "Shorter prompts always perform better", why: "The technical version isn't shorter, and length isn't the variable." },
      { t: "Adjectives are filtered out before processing", why: "They're processed normally; they just carry little signal." }
    ]
  },
  {
    type: "multi",
    topic: "The seven slots",
    q: "Which slots do beginners most often leave blank, with the biggest cost to the result? (Select all that apply.)",
    options: [
      { t: "Composition — shot size, angle, where the subject sits in frame", correct: true, why: "Blank gives you centred, waist-up and flat. The most underused slot by far." },
      { t: "Lighting", correct: true, why: "Blank gives flat even lighting. Lighting is most of what makes an image look intentional." },
      { t: "Action — what the subject is actually doing", correct: true, why: "Blank gives a static frontal portrait. This is the slot that kills energy." },
      { t: "Subject", why: "Almost nobody omits the subject — it's the one thing everyone writes." },
      { t: "Technical — lens and aspect ratio", correct: true, why: "Often skipped, and lens language is one of the strongest and most reliable style levers available." }
    ]
  },
  {
    type: "mc",
    topic: "Fixing a defect",
    q: "Your generated image is excellent except for a malformed hand. What do you do?",
    options: [
      { t: "Inpaint just that region", correct: true, why: "Everything else stays exactly as it is. Re-rolling discards the image you liked for a random new one." },
      { t: "Regenerate with 'perfect hands' added to the prompt", why: "New noise, new image. You've lost the composition, and the instruction is unreliable anyway." },
      { t: "Add 'deformed hands' to the negative prompt and regenerate", why: "Reasonable for future generations, but it doesn't save this one." },
      { t: "Increase the step count and regenerate", why: "Detail refinement won't fix anatomy, and you'd lose the image regardless." }
    ]
  },
  {
    type: "mc",
    topic: "Composition changes",
    q: "The subject is centred and you want them on the left third. Why won't more steps help?",
    options: [
      { t: "Global composition settles in the early denoising steps — later steps only refine detail", correct: true, why: "Layout is decided early. You need a new seed with explicit composition terms, or structural control." },
      { t: "Composition is controlled by the aspect ratio only", why: "Aspect ratio sets the canvas, not the placement." },
      { t: "The model ignores composition instructions entirely", why: "It responds to them well — but at generation time, not by refining an existing layout." },
      { t: "You need a higher resolution first", why: "Unrelated." }
    ]
  },
  {
    type: "mc",
    topic: "Consistency ladder",
    q: "You need forty on-brand images. What should you do FIRST?",
    options: [
      { t: "Write one locked style block covering palette, lighting, lens and framing, and reuse it verbatim in every prompt", correct: true, why: "Free, immediate, and responsible for most of the achievable consistency. Climb the ladder only as far as the project requires." },
      { t: "Train a LoRA adapter on your brand imagery", why: "Top of the ladder — hours of work and a dataset. Most projects never need it, and you'd be solving the problem out of order." },
      { t: "Generate forty images and pick the most similar ones", why: "Expensive selection instead of cheap control, and you'll still have gaps." },
      { t: "Use the same seed for all forty", why: "Same seed with different prompts doesn't give consistent style — and identical seeds with identical prompts give you the same image forty times." }
    ]
  },
  {
    type: "tf",
    topic: "Negative prompts",
    q: "Adding 'no text' to the negative prompt reliably guarantees no text will appear in the image.",
    answer: false,
    why: "Negative prompts shift probability; they don't forbid. If text absolutely must not appear, check the output rather than trusting the negative. Long copy-pasted negative lists also tend to flatten images toward a bland average."
  },
  {
    type: "mc",
    topic: "Character consistency",
    q: "What most reliably makes a viewer register two images as the same character?",
    options: [
      { t: "A distinctive non-facial detail — wire-rimmed glasses, a specific garment, a hearing aid", correct: true, why: "Faces drift between generations even with careful prompting. Distinctive accessories carry recognition much more robustly." },
      { t: "A very detailed facial description", why: "Helps, but faces are exactly what drifts most. Detail alone doesn't hold it." },
      { t: "Using the same seed", why: "Same seed with a different prompt gives a different image; it isn't a character lock." },
      { t: "Generating at higher resolution", why: "No effect on identity consistency." }
    ]
  },
  {
    type: "mc",
    topic: "Efficient iteration",
    q: "Why draft at low resolution with fewer steps before committing?",
    options: [
      { t: "At the drafting stage you're choosing composition, not admiring detail — and upscaling the one keeper is far cheaper than generating twenty at full size", correct: true, why: "The same principle as storyboarding before video: make the cheap decisions cheaply." },
      { t: "Low-resolution images have better composition", why: "Composition is the same; only the cost differs." },
      { t: "High resolution causes more artefacts", why: "Not reliably true, and not the reason." },
      { t: "It's required before upscaling works", why: "Upscaling works on any input." }
    ]
  },
  {
    type: "short",
    topic: "Commercial risk",
    q: "Your team wants to use AI-generated photography of 'doctors' on a public healthcare website. What do you raise before it ships?",
    model: "Four things, none of them technical, which is why they get discovered late. Likeness: the images must not resemble identifiable real people, so I'd check outputs rather than assume. Licensing: commercial usage rights, training-data provenance and whether the vendor indemnifies us differ a lot between platforms, and that's a legal sign-off before scale rather than after. Disclosure: healthcare audiences have a high expectation that imagery is genuine, so I'd want a clear position on whether we label these as synthetic — publishing generated 'doctors' without disclosure on a health site is a trust risk out of proportion to the cost saving. And representation: an underspecified prompt inherits the training distribution, so 'a doctor' will produce a skew nobody chose; if representation matters we specify it explicitly and then audit the set we actually produced. I'd also suggest the cheaper safer option is worth pricing — for a health site, real photography of real staff may simply be the better product.",
    rubric: [
      "Likeness / not generating identifiable real people",
      "Licensing and commercial rights, provenance, indemnification",
      "Disclosure expectations, especially in healthcare",
      "Representation bias from underspecified prompts, plus auditing the output set",
      "Bonus: questions whether generated imagery is the right choice at all here"
    ]
  },
  {
    type: "mc",
    topic: "Camera angle meaning",
    q: "You didn't specify a camera angle and the model produced a low-angle shot of a nurse. Why does that matter?",
    options: [
      { t: "Low angles read as imposing or powerful, so an unintended one changes the emotional message of the image", correct: true, why: "Camera angle carries meaning whether or not you chose it. Leaving the slot blank doesn't produce neutrality — it produces whatever the model picked." },
      { t: "Low angles are technically lower quality", why: "No quality difference; it's a semantic issue." },
      { t: "Low angles cost more to generate", why: "No cost difference." },
      { t: "It doesn't matter — viewers don't notice angle", why: "Viewers respond to it strongly, usually without consciously registering why." }
    ]
  }
]);
