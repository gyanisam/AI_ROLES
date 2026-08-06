/* ============================================================
   quiz.js — chapter quiz engine.

   Question banks register themselves:
     QUIZ.register("s01", [ {...}, {...} ]);

   Question shapes
   ---------------
   { type:"mc",    topic, q, code?, options:[{t, correct?, why}] }
   { type:"multi", topic, q, code?, options:[{t, correct?, why}] }   // partial credit
   { type:"tf",    topic, q, answer:true|false, why }
   { type:"short", topic, q, model, rubric:[...] }                   // self-graded

   `why` on every option is the point of the exercise — it explains why a
   tempting wrong answer is wrong. `topic` feeds the weak-area panel.
   ============================================================ */

const QUIZ = (() => {
  const banks = {};
  /* Registering after the page has already rendered re-draws that quiz, so the
     order in which the bank script and layout.js execute doesn't matter. */
  const register = (id, questions) => {
    banks[id] = questions;
    if (document.readyState !== "loading") {
      document.querySelectorAll(`[data-quiz="${id}"]`).forEach(m => render(m));
    }
  };

  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* Stable identity for a question across shuffles and sessions. Questions
     have no ids, so this is an FNV-1a hash of the only stable content — type
     and wording. Editing a question's wording orphans its miss record; the
     review page prunes those rather than erroring. */
  const qKey = q => {
    const s = (q.type || "") + "|" + (q.q || "");
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(36);
  };

  /* Which stage a graded question belongs to, for the miss ledger.
     Review-session questions carry their source stage in _src; ordinary
     chapter quizzes ARE the stage; exams span stages and aren't tracked. */
  const srcOf = (q, quizId) =>
    q._src || (kindOf(quizId) === "stage" && quizId !== "review" ? quizId : null);

  /* Exams are not chapters, so they get their own wording — telling someone who
     has just sat the 75-question final to "re-read this stage" is nonsense. */
  const KIND = { stage: "chapter", track: "track exam", final: "final assessment", review: "review session" };

  function kindOf(quizId) {
    if (quizId === "final-exam") return "final";
    if (quizId === "review") return "review";
    return /-exam$/.test(quizId) ? "track" : "stage";
  }

  function band(pct, kind = "stage") {
    if (pct >= 85) return { label: "Strong", cls: "ok", msg: {
      stage: "You can defend this chapter in an interview. Move on.",
      track: "This track will hold up under questioning. Move on.",
      final: "You can defend the technical half of this job description. Spend your remaining time on the demo and the stories, not on more study.",
      review: "These have stuck. Anything you got right twice in a row retires from the drill pool.",
    }[kind] };
    if (pct >= 70) return { label: "Solid", cls: "warn", msg: {
      stage: "Good enough to continue — but review the flagged topics below first.",
      track: "Good enough to continue — review the flagged topics before the next track.",
      final: "Apply anyway — you will learn more from two interviews than two weeks of revision. Restudy the flagged topics in parallel.",
      review: "Getting there. The ones you missed again stay in the pool — expect them next session.",
    }[kind] };
    return { label: "Restudy", cls: "bad", msg: {
      stage: "Re-read this stage before moving on. Getting this shaky topic solid now saves you a week later.",
      track: "Go back over the stages behind the flagged topics before taking this again.",
      final: "Look at which tracks the flagged topics cluster in — it is usually one or two, and usually evaluation and RAG debugging.",
      review: "These aren't sticking from quizzes alone — follow the 'from' link on each and re-read that section, not the whole stage.",
    }[kind] };
  }

  function render(mount) {
    const quizId = mount.dataset.quiz;
    const bank = banks[quizId];
    if (!bank || !bank.length) {
      mount.innerHTML = `<div class="note"><span class="label">Quiz</span>Not written yet for this stage.</div>`;
      return;
    }

    let questions = shuffle(bank).map(q =>
      (q.type === "mc" || q.type === "multi") ? { ...q, options: shuffle(q.options) } : q
    );
    let submitted = false;

    function draw() {
      const prev = Progress.getQuiz(quizId);
      mount.innerHTML = `
        <div class="quiz-head">
          <h3>${quizId === "final-exam" ? "Final assessment" : quizId === "review" ? "Review session" : /-exam$/.test(quizId) ? "Track exam" : "Chapter quiz"}</h3>
          <span class="pill">${questions.length} questions</span>
          ${prev ? `<span class="pill ${prev.best >= 85 ? "ok" : prev.best >= 70 ? "warn" : "bad"}">best ${prev.best}% · ${prev.attempts} attempt${prev.attempts > 1 ? "s" : ""}</span>` : ""}
        </div>
        <form class="quiz-form">
          ${questions.map((q, i) => qHTML(q, i)).join("")}
          <div class="quiz-actions">
            <button type="submit" class="btn">Submit answers</button>
            <button type="button" class="btn ghost" data-act="retake">Reshuffle &amp; retake</button>
          </div>
        </form>
        <div class="quiz-result" hidden></div>`;

      mount.querySelector(".quiz-form").addEventListener("submit", e => { e.preventDefault(); grade(); });
      mount.querySelector('[data-act="retake"]').addEventListener("click", () => {
        questions = shuffle(bank).map(q =>
          (q.type === "mc" || q.type === "multi") ? { ...q, options: shuffle(q.options) } : q
        );
        submitted = false;
        draw();
        mount.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    function qHTML(q, i) {
      const head = `
        <div class="q" data-i="${i}">
          <div class="qtype">${q.type === "multi" ? "select all that apply" : q.type === "tf" ? "true / false" : q.type === "short" ? "short answer — self graded" : "single choice"}${q.topic ? " · " + esc(q.topic) : ""}${q._srcHref ? ` · <a href="${esc(q._srcHref)}">from ${esc(q._srcTitle || q._src)}</a>` : ""}</div>
          <div class="qtext"><span class="qnum">${i + 1}.</span>${esc(q.q)}</div>
          ${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}`;

      if (q.type === "short") {
        return head + `
          <textarea name="q${i}" placeholder="Write your answer, then submit to compare with the model answer."></textarea>
          <div class="model-answer" hidden></div>
        </div>`;
      }
      if (q.type === "tf") {
        return head + `
          <label class="opt"><input type="radio" name="q${i}" value="true"><span>True</span></label>
          <label class="opt"><input type="radio" name="q${i}" value="false"><span>False</span></label>
        </div>`;
      }
      const input = q.type === "multi" ? "checkbox" : "radio";
      return head + q.options.map((o, j) =>
        `<label class="opt"><input type="${input}" name="q${i}" value="${j}"><span>${esc(o.t)}</span></label>`
      ).join("") + `</div>`;
    }

    function grade() {
      if (submitted) return;
      submitted = true;

      let score = 0, total = 0;
      const weak = new Set();
      const form = mount.querySelector(".quiz-form");
      // Feed the review ledger: every graded question is a hit or a miss
      // against its source stage. Exams are skipped (srcOf returns null).
      const credit = (q, ok) => {
        const src = srcOf(q, quizId);
        if (!src) return;
        if (ok) Progress.recordHit(src, qKey(q));
        else Progress.recordMiss(src, qKey(q), q.topic);
      };

      questions.forEach((q, i) => {
        const node = mount.querySelector(`.q[data-i="${i}"]`);
        total += 1;

        if (q.type === "short") {
          const ma = node.querySelector(".model-answer");
          ma.hidden = false;
          ma.innerHTML = `<div class="note key"><span class="label">Model answer</span>${esc(q.model)}
            ${q.rubric ? `<ul>${q.rubric.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
            <div style="margin-top:.6rem">Did your answer cover the key points?
              <button type="button" class="btn sm ghost" data-self="yes">Yes</button>
              <button type="button" class="btn sm ghost" data-self="no">Not really</button>
            </div></div>`;
          ma.querySelectorAll("[data-self]").forEach(b => b.addEventListener("click", () => {
            const yes = b.dataset.self === "yes";
            if (!b.dataset.counted) {
              b.dataset.counted = "1";
              if (yes) { score += 1; } else if (q.topic) { weak.add(q.topic); }
              credit(q, yes);
              showResult(score, total, weak);
            }
            ma.querySelectorAll("[data-self]").forEach(x => x.disabled = true);
            b.classList.add(yes ? "" : "ghost");
          }));
          total -= 0; // still counted; the self-grade adds the point
          return;
        }

        if (q.type === "tf") {
          const picked = form.querySelector(`input[name="q${i}"]:checked`);
          const right = String(q.answer);
          node.querySelectorAll(".opt").forEach(opt => {
            const val = opt.querySelector("input").value;
            if (val === right) opt.classList.add("correct");
            if (opt.querySelector("input").checked && val !== right) opt.classList.add("incorrect");
            opt.querySelector("input").disabled = true;
          });
          const ok = picked && picked.value === right;
          if (ok) score += 1; else if (q.topic) weak.add(q.topic);
          credit(q, ok);
          node.insertAdjacentHTML("beforeend",
            `<div class="note ${ok ? "tip" : "warn"}"><span class="label">${ok ? "Correct" : "Not quite"}</span>${esc(q.why)}</div>`);
          return;
        }

        // mc / multi
        const chosen = [...form.querySelectorAll(`input[name="q${i}"]:checked`)].map(el => +el.value);
        const correctIdx = q.options.map((o, j) => o.correct ? j : -1).filter(j => j >= 0);

        node.querySelectorAll(".opt").forEach((opt, j) => {
          const isCorrect = !!q.options[j].correct;
          const wasChosen = chosen.includes(j);
          if (isCorrect) opt.classList.add("correct");
          if (wasChosen && !isCorrect) opt.classList.add("incorrect");
          if (q.options[j].why && (isCorrect || wasChosen)) {
            opt.querySelector("span").insertAdjacentHTML("beforeend",
              `<span class="why">${isCorrect ? "✓ " : "✗ "}${esc(q.options[j].why)}</span>`);
          }
          opt.querySelector("input").disabled = true;
        });

        if (q.type === "mc") {
          const ok = chosen.length === 1 && correctIdx.includes(chosen[0]);
          if (ok) score += 1; else if (q.topic) weak.add(q.topic);
          credit(q, ok);
        } else {
          // partial credit: (hits - false positives) / number correct, floored at 0
          const hits = chosen.filter(j => correctIdx.includes(j)).length;
          const fps = chosen.length - hits;
          const frac = Math.max(0, (hits - fps) / correctIdx.length);
          score += frac;
          if (frac < 1 && q.topic) weak.add(q.topic);
          credit(q, frac === 1);   // partial credit still means it hasn't stuck
        }
      });

      showResult(score, total, weak);
      mount.querySelector('button[type="submit"]').disabled = true;
    }

    function showResult(score, total, weak) {
      const pct = Math.round((score / total) * 100);
      const b = band(pct, kindOf(quizId));
      const weakArr = [...weak];
      const box = mount.querySelector(".quiz-result");
      box.hidden = false;
      box.innerHTML = `
        <div class="score">${pct}% <span class="pill ${b.cls}">${b.label}</span></div>
        <div style="color:var(--fg-muted);font-size:.9rem">${Math.round(score * 10) / 10} of ${total} points. ${b.msg}</div>
        ${weakArr.length ? `<div style="margin-top:.8rem"><strong style="font-size:.85rem">Topics to review:</strong>
          <div style="margin-top:.35rem;display:flex;gap:.35rem;flex-wrap:wrap">${weakArr.map(t => `<span class="pill bad">${esc(t)}</span>`).join("")}</div></div>` : ""}`;
      Progress.recordQuiz(quizId, { score, total, weakTopics: weakArr });
    }

    draw();
  }

  function init() {
    document.querySelectorAll("[data-quiz]").forEach(m => render(m));
    // banks loaded from a cached/deferred script can arrive late — catch them
    window.addEventListener("load", () =>
      document.querySelectorAll("[data-quiz]").forEach(m => {
        if (!m.querySelector(".quiz-form") && banks[m.dataset.quiz]) render(m);
      }));
  }

  return { register, init, band, shuffle, qKey, bank: id => banks[id] || null };
})();
