QUIZ.register("s19", [
  {
    type: "mc",
    topic: "How diffusion works",
    q: "Why does the same prompt produce a different image each time unless you fix something?",
    options: [
      { t: "Generation starts from random noise, and the starting noise determines the result — fixing the seed fixes the noise", correct: true, why: "The prompt steers the denoising; the noise is what's being denoised. Same prompt plus same seed gives the same image." },
      { t: "The model is retrained between requests", why: "Weights are static." },
      { t: "Temperature is applied as in language models", why: "Image models don't use temperature in that sense — the randomness comes from the initial noise." },
      { t: "The prompt is interpreted differently each time", why: "The text encoding is deterministic. The variability is upstream of it." }
    ]
  },
  {
    type: "mc",
    topic: "Steps and composition",
    q: "You want the subject moved to the left of the frame. Increasing the step count from 30 to 100 won't help. Why?",
    options: [
      { t: "Global composition settles in the early steps; later steps only refine detail", correct: true, why: "Layout is decided early. Changing it needs a different seed, a composition instruction, or structural control — not more refinement of the same layout." },
      { t: "Step count only affects colour accuracy", why: "It affects detail broadly, not just colour." },
      { t: "100 steps causes the model to overfit the prompt", why: "Overfitting isn't a concept at inference time." },
      { t: "Composition is fixed by the text encoder and can never change", why: "It can absolutely change — with a new seed or explicit composition guidance." }
    ]
  },
  {
    type: "mc",
    topic: "Latent space",
    q: "What does working in latent space rather than pixel space buy you?",
    options: [
      { t: "Far fewer values to denoise at each step, which is what makes generation fast and cheap enough to be practical", correct: true, why: "Denoising a 64×64 latent instead of a 1024×1024 image is dramatically less computation, repeated across every step." },
      { t: "Higher image resolution", why: "Resolution comes from the decoder. Latent space is about efficiency." },
      { t: "Better prompt understanding", why: "That's the text encoder's job." },
      { t: "Reproducibility across runs", why: "That's the seed." }
    ]
  },
  {
    type: "mc",
    topic: "Video difficulty",
    q: "Why is temporal consistency the central problem in video generation?",
    options: [
      { t: "Independently generated frames drift — the subject's face and clothing change slightly each frame, producing flicker", correct: true, why: "Video models must attend across frames to stay coherent, which is computationally heavy. Hence short clips and per-second pricing." },
      { t: "Video files are larger than image files", why: "Storage isn't the constraint; generation coherence is." },
      { t: "Frame rates vary between playback devices", why: "A delivery concern, unrelated to generation." },
      { t: "Audio has to be synchronised", why: "A separate problem, and usually handled outside the video model." }
    ]
  },
  {
    type: "mc",
    topic: "Choosing a mode",
    q: "A generated image is perfect except the subject has a malformed hand. What's the right fix?",
    options: [
      { t: "Inpaint just that region — everything else stays untouched", correct: true, why: "Inpainting regenerates only the masked area. Re-rolling the whole prompt loses the image you liked." },
      { t: "Regenerate with the same prompt plus 'perfect hands'", why: "You'd get a completely different image, and negative-style instructions are unreliable for this." },
      { t: "Increase the step count and regenerate", why: "New noise, new image. You've lost the composition." },
      { t: "Use outpainting", why: "Outpainting extends beyond the frame; it doesn't fix an interior region." }
    ]
  },
  {
    type: "tf",
    topic: "Text in images",
    q: "For a brand name that must be exactly right, the correct production approach is to generate the image with the text included and regenerate until it's correct.",
    answer: false,
    why: "Generate the scene with a blank sign and composite the text afterwards. Diffusion refines locally while letterforms are a global constraint, so exact spelling is unreliable — and compositing is cheaper, instantly correctable, and guarantees the brand font."
  },
  {
    type: "multi",
    topic: "Modality economics",
    q: "Which facts should change how you architect a system involving video generation? (Select all that apply.)",
    options: [
      { t: "It's priced per second of output, not per generation", correct: true, why: "Cost scales with duration, so a 30-second cut is not three times a 10-second one in effort but is in price." },
      { t: "Each attempt takes minutes, so iteration is slow", correct: true, why: "This is the bigger planning constraint. You cannot explore in video the way you explore in text." },
      { t: "Consistency across separate clips remains your problem, not the model's", correct: true, why: "A model keeps one clip coherent. Keeping shot 3 looking like shot 1 is on you." },
      { t: "You should settle composition and style on cheap images first", correct: true, why: "The entire Stage 22 workflow is built on this. Decide the shot before you pay for it." },
      { t: "Video models support the same context window and tool calling as LLMs", why: "They don't have either. Reasoning about them as LLMs leads to wrong architectures." }
    ]
  },
  {
    type: "mc",
    topic: "Evaluating generative media",
    q: "What's the most honest primary metric for an image or video pipeline?",
    options: [
      { t: "Acceptance rate — the fraction of generations usable without regenerating", correct: true, why: "It predicts both your cost and your timeline, and unlike 'quality' it's actually measurable." },
      { t: "A single aesthetic quality score", why: "Not measurable in any stable way, and it doesn't tell you what work remains." },
      { t: "Resolution of the output", why: "A setting, not a quality." },
      { t: "Generation speed", why: "Worth tracking, but fast unusable output has negative value." }
    ]
  },
  {
    type: "short",
    topic: "Explaining the economics",
    q: "A stakeholder asks why a 2-minute AI-generated video will cost far more than 100 AI-generated images. Explain.",
    model: "Three reasons compound. Video is priced per second of output rather than per generation, so two minutes is a large amount of billed content before any retries. Each attempt takes minutes rather than seconds, so the iteration cost is in time as well as money — and you will iterate, because motion is much harder to specify than a still. And the acceptance rate is lower: a still image that's 90% right can often be inpainted, whereas a clip with flicker or a subject that changes appearance mid-shot usually has to be regenerated entirely. Realistically you should budget three to five attempts per shot. That's exactly why the sensible workflow settles the script, the character design and every shot's composition on cheap images first, and only commits to video once each shot is already decided — the storyboard is the cost control, not just a creative step.",
    rubric: [
      "Priced per second of output",
      "Slow iteration — minutes per attempt",
      "Lower acceptance rate / harder to patch than a still",
      "Concludes with storyboarding on cheap images as the cost control"
    ]
  },
  {
    type: "mc",
    topic: "Image-to-image strength",
    q: "You run image-to-image at denoise strength 0.9. What should you expect?",
    options: [
      { t: "Output barely related to the input image — high strength means most of the original is destroyed before regeneration", correct: true, why: "Strength controls how much noise is added before denoising. Low values keep the composition; high values approach text-to-image." },
      { t: "A near-identical copy of the input", why: "That's what low strength gives you." },
      { t: "The same image at higher resolution", why: "That's upscaling, a different operation." },
      { t: "An error, since strength is capped at 0.5", why: "It runs from 0 to 1 in most implementations." }
    ]
  }
]);
