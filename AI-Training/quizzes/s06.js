QUIZ.register("s06", [
  {
    type: "mc",
    topic: "Base rates",
    q: "A test is 99% accurate for a disease affecting 1 in 1,000 people. You test positive. Roughly what's the chance you have it?",
    options: [
      { t: "About 9%", correct: true, why: "In 100,000 people: 100 have it and 99 are caught; 99,900 don't and 999 test positive anyway. 99 real out of 1,098 positives ≈ 9%. Low base rates make false positives dominate." },
      { t: "99%", why: "This is the intuitive answer and it's wrong. It confuses 'the test is right 99% of the time' with 'a positive result is right 99% of the time'." },
      { t: "50%", why: "A common hedge, but the arithmetic gives a specific and much lower number." },
      { t: "Cannot be determined without more information", why: "The accuracy and the base rate are exactly the two things you need." }
    ]
  },
  {
    type: "mc",
    topic: "Cosine vs dot product",
    q: "Why does cosine similarity divide the dot product by the vectors' magnitudes?",
    options: [
      { t: "So length doesn't affect the score — direction carries the meaning, magnitude mostly reflects text length", correct: true, why: "A long document and a short sentence on the same topic should score alike. Normalising makes that true." },
      { t: "To keep the result positive", why: "Cosine still ranges from −1 to 1." },
      { t: "To make the computation faster", why: "It adds two norm calculations. Dot product alone is cheaper — which is why some vector stores normalise on ingest and then use dot product." },
      { t: "Because embeddings can contain negative numbers", why: "They can, and that's fine for both measures." }
    ]
  },
  {
    type: "mc",
    topic: "Temperature",
    q: "What does raising temperature from 0.2 to 1.2 do?",
    options: [
      { t: "Flattens the next-token probability distribution, so less likely tokens get chosen more often", correct: true, why: "Temperature divides the raw scores before softmax. Higher means flatter means more variety." },
      { t: "Makes the model more confident in its answer", why: "The opposite — it makes the output less deterministic. Temperature doesn't touch confidence." },
      { t: "Makes the model reason more carefully", why: "It affects sampling, not reasoning. Chain-of-thought prompting affects reasoning." },
      { t: "Increases the number of tokens generated", why: "Length is governed by max_tokens and stop conditions." }
    ]
  },
  {
    type: "mc",
    topic: "Log probabilities",
    q: "Why do model APIs report log-probabilities rather than plain probabilities?",
    options: [
      { t: "Multiplying hundreds of small probabilities underflows to zero; in log-space multiplication becomes addition and stays numerically stable", correct: true, why: "A 500-token sequence probability is far below what a float can represent. Summing logs sidesteps the problem entirely." },
      { t: "Log-probabilities are more accurate", why: "Same information, different representation. The gain is numerical stability, not accuracy." },
      { t: "Because probabilities can be negative", why: "Probabilities are always between 0 and 1. It's the logs that are negative." },
      { t: "To make the values easier for humans to read", why: "Plain probabilities are far easier to read. This is a machine-precision decision." }
    ]
  },
  {
    type: "tf",
    topic: "Gradient descent",
    q: "Gradient descent is guaranteed to find the best possible set of model parameters.",
    answer: false,
    why: "It finds a low point, not necessarily the lowest. Loss landscapes have many local minima. In practice a good-enough minimum is usually fine, but 'converged' and 'optimal' are different claims and conflating them is a giveaway."
  },
  {
    type: "mc",
    topic: "Learning rate",
    q: "Your training loss oscillates wildly and never settles. Most likely cause?",
    options: [
      { t: "The learning rate is too high — each step overshoots the minimum", correct: true, why: "Steps too large bounce back and forth across the valley instead of descending into it. The first knob to turn." },
      { t: "The learning rate is too low", why: "Too low gives slow, smooth progress — not oscillation." },
      { t: "Too many epochs", why: "That causes overfitting: training loss keeps falling while validation loss rises. Different symptom." },
      { t: "The dataset is too small", why: "Causes overfitting and variance between runs, not step-by-step oscillation." }
    ]
  },
  {
    type: "mc",
    topic: "Embeddings and negation",
    q: "You embed 'no evidence of infection' and 'evidence of infection'. What do you expect?",
    options: [
      { t: "A high similarity score, because embeddings capture topic much better than they capture negation", correct: true, why: "A real and important weakness. Retrieval will happily return the opposite of what was asked, which is why clinical and legal RAG needs extra care." },
      { t: "A score near −1, since the meanings are opposite", why: "Embedding spaces don't place negations at opposite poles. Opposites are usually near-neighbours." },
      { t: "A score near 0, since they contradict", why: "They share nearly all their vocabulary and topic. Similarity will be high." },
      { t: "An error, because embeddings can't handle negation words", why: "They handle them fine mechanically — they just don't represent the semantic flip strongly." }
    ]
  },
  {
    type: "tf",
    topic: "Matrices",
    q: "A neural network layer is essentially a matrix multiplication followed by a non-linear function.",
    answer: true,
    why: "Multiply the input vector by a learned weight matrix, add a bias, then apply something like ReLU. Stacking many of these and learning the weights by gradient descent is deep learning. The non-linearity is essential — without it, stacked layers collapse into a single matrix."
  },
  {
    type: "short",
    topic: "Explaining accuracy",
    q: "Your readmission model is 90% accurate on both classes, and 11.4% of patients are actually readmitted. A manager wants to deploy it to trigger nurse follow-up calls. What do you tell them?",
    model: "I'd walk through what 90% means for the people making the calls. Out of 1,000 patients, about 114 will be readmitted and we'd catch roughly 103 of them. But of the 886 who won't be, we'd wrongly flag about 89. So around 192 patients get flagged and only 103 are real — a bit over half. That's not a reason to stop; it may be perfectly good if a follow-up call is cheap and a missed readmission is expensive. But the manager needs to plan for roughly 190 calls per 1,000 discharges, not 114, and we should choose the threshold based on the relative cost of a missed case versus a wasted call rather than on maximising accuracy. I'd also want to know the test-set size before trusting the 90% at all.",
    rubric: [
      "Converts accuracy into actual counts of true and false positives",
      "States the resulting precision plainly",
      "Frames the threshold as a cost trade-off, not an accuracy maximisation",
      "Doesn't simply reject the model — gives the manager what they need to decide"
    ]
  },
  {
    type: "mc",
    topic: "Study strategy",
    q: "You're worried your maths is too weak for AI engineering. What's the most sensible approach?",
    options: [
      { t: "Learn the intuitions now and return for depth only when a specific problem demands it", correct: true, why: "For a solution-engineering role the intuitions cover nearly everything. Stopping to complete a linear algebra course first is a very common way to stall for months." },
      { t: "Complete a full linear algebra and calculus course before continuing", why: "Months of delay for knowledge this role rarely uses. Necessary for a research path, not this one." },
      { t: "Skip maths entirely — the libraries handle it", why: "Then you can't explain why cosine is used, or why 99% accuracy can be worthless. Those are interview questions." },
      { t: "Memorise the key formulas", why: "Formulas without intuition don't survive a follow-up question." }
    ]
  }
]);
