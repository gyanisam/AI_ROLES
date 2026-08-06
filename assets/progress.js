/* ============================================================
   progress.js — all learner state. Browser-only (localStorage).
   Nothing is uploaded anywhere. Export/import to back it up.
   ============================================================ */

const Progress = (() => {
  const KEY = "aise-training-progress-v1";

  const blank = () => ({
    version: 1,
    createdAt: Date.now(),
    stages: {},   // stageId -> { status, checks:{}, completedAt }
    quizzes: {},  // quizId  -> { best, last, attempts, lastAt, weakTopics:[] }
    activity: {}, // "YYYY-MM-DD" -> minutes-ish counter (page visits * 1)
    notes: {}
  });

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      const parsed = JSON.parse(raw);
      return { ...blank(), ...parsed };
    } catch (e) {
      console.warn("Progress: could not read saved state, starting fresh.", e);
      return blank();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Progress: could not save (storage full or blocked).", e);
    }
    document.dispatchEvent(new CustomEvent("progress:changed"));
  }

  /* ---------- stages ---------- */
  function getStage(id) {
    return state.stages[id] || { status: "not-started", checks: {} };
  }
  function setStageStatus(id, status) {
    const s = getStage(id);
    s.status = status;
    if (status === "done") s.completedAt = Date.now();
    state.stages[id] = s;
    save();
  }
  function setCheck(stageId, checkId, on) {
    const s = getStage(stageId);
    s.checks[checkId] = !!on;
    if (s.status === "not-started") s.status = "in-progress";
    state.stages[stageId] = s;
    save();
  }
  function touchStage(id) {
    const s = getStage(id);
    if (s.status === "not-started") { s.status = "in-progress"; state.stages[id] = s; save(); }
    markActivity();
  }

  /* ---------- quizzes ---------- */
  function recordQuiz(quizId, { score, total, weakTopics }) {
    const pct = total ? Math.round((score / total) * 100) : 0;
    const q = state.quizzes[quizId] || { best: 0, attempts: 0 };
    q.last = pct;
    q.best = Math.max(q.best || 0, pct);
    q.attempts = (q.attempts || 0) + 1;
    q.lastAt = Date.now();
    q.weakTopics = weakTopics || [];
    state.quizzes[quizId] = q;
    markActivity();
    save();
    return q;
  }
  function getQuiz(quizId) { return state.quizzes[quizId] || null; }

  /* ---------- activity ---------- */
  function markActivity() {
    const d = new Date().toISOString().slice(0, 10);
    state.activity[d] = (state.activity[d] || 0) + 1;
  }
  function streak() {
    let n = 0;
    const day = 86400000;
    for (let i = 0; i < 400; i++) {
      const d = new Date(Date.now() - i * day).toISOString().slice(0, 10);
      if (state.activity[d]) n++;
      else if (i > 0) break;
    }
    return n;
  }
  function activeDays() { return Object.keys(state.activity).length; }

  /* ---------- rollups ---------- */
  function trackStats(trackId) {
    const t = CURRICULUM.trackById(trackId);
    if (!t) return null;
    const ids = t.stages.map(s => s.id);
    const done = ids.filter(id => getStage(id).status === "done").length;
    const started = ids.filter(id => getStage(id).status !== "not-started").length;
    const scored = ids.map(id => getQuiz(id)).filter(Boolean);
    const avg = scored.length
      ? Math.round(scored.reduce((a, q) => a + q.best, 0) / scored.length)
      : null;
    // quiz coverage matters: an average over 1 of 7 quizzes is not a track score
    const coverage = ids.length ? scored.length / ids.length : 0;
    return {
      total: ids.length, done, started,
      pct: ids.length ? Math.round((done / ids.length) * 100) : 0,
      quizAvg: avg, quizzesTaken: scored.length, coverage
    };
  }

  function overall() {
    const total = CURRICULUM.totalStages;
    const done = CURRICULUM.allStages.filter(s => getStage(s.id).status === "done").length;
    const quizzes = Object.values(state.quizzes);
    const avg = quizzes.length ? Math.round(quizzes.reduce((a, q) => a + q.best, 0) / quizzes.length) : null;
    const minsDone = CURRICULUM.allStages
      .filter(s => getStage(s.id).status === "done")
      .reduce((a, s) => a + (s.mins || 0), 0);
    return {
      total, done, pct: Math.round((done / total) * 100),
      quizAvg: avg, quizzesTaken: quizzes.length,
      minsDone, minsTotal: CURRICULUM.totalMins
    };
  }

  /* ---------- role awareness ----------
     The chosen role lives in localStorage ("airready-role", written by
     roles.js). progress.js must keep working on pages that don't load
     roles.js, so everything here degrades to the full-course view. */
  function currentRole() {
    try {
      const id = localStorage.getItem("airready-role");
      if (id && typeof ROLES !== "undefined") return ROLES.byId(id);
    } catch (e) {}
    return null;
  }

  function roleTrackIds() {
    const r = currentRole();
    if (!r) return CURRICULUM.tracks.map(t => t.id);
    return r.flow.filter(s => s.track).map(s => s.track);
  }

  /* overall() restricted to the selected role's tracks, so a PM-route
     learner isn't permanently capped at a low percentage by stages
     their role never asks for. Falls back to overall() with no role. */
  function overallForRole() {
    const r = currentRole();
    if (!r) return { ...overall(), role: null };
    const ids = roleTrackIds();
    const stages = CURRICULUM.tracks
      .filter(t => ids.includes(t.id))
      .flatMap(t => t.stages);
    const done = stages.filter(s => getStage(s.id).status === "done").length;
    const minsDone = stages.filter(s => getStage(s.id).status === "done")
      .reduce((a, s) => a + (s.mins || 0), 0);
    const minsTotal = stages.reduce((a, s) => a + (s.mins || 0), 0);
    const quizzes = stages.map(s => getQuiz(s.id)).filter(Boolean);
    const avg = quizzes.length ? Math.round(quizzes.reduce((a, q) => a + q.best, 0) / quizzes.length) : null;
    return {
      total: stages.length, done,
      pct: stages.length ? Math.round((done / stages.length) * 100) : 0,
      quizAvg: avg, quizzesTaken: quizzes.length,
      minsDone, minsTotal, role: r
    };
  }

  /* Readiness = how much of each JD line you can defend.
     Half the credit is "did the stages", half is "passed the quizzes".
     Untaken quizzes count as zero — you can't claim a skill you never tested. */
  function readiness() {
    const r = currentRole();
    const map = (r && r.jd === "manager" && CURRICULUM.jdMapManager)
      ? CURRICULUM.jdMapManager : CURRICULUM.jdMap;
    return map.map(row => {
      const parts = row.tracks.map(id => {
        const st = trackStats(id);
        if (!st) return 0;
        const doneScore = st.pct;                                  // 0-100
        const quizScore = (st.quizAvg || 0) * st.coverage;         // penalised by coverage
        return doneScore * 0.5 + quizScore * 0.5;
      });
      const val = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length) : 0;
      return { req: row.req, tracks: row.tracks, score: val };
    });
  }

  /* Every topic you got wrong, most-recent first, deduped. */
  function weakAreas() {
    const map = new Map();
    Object.entries(state.quizzes).forEach(([quizId, q]) => {
      (q.weakTopics || []).forEach(t => {
        const k = quizId + "|" + t;
        if (!map.has(k)) map.set(k, { stageId: quizId, topic: t, at: q.lastAt || 0 });
      });
    });
    return [...map.values()].sort((a, b) => b.at - a.at);
  }

  /* Rough finish estimate from your own pace so far. */
  function paceEstimate() {
    const o = overall();
    const days = activeDays();
    if (!days || !o.minsDone) return null;
    const minsPerActiveDay = o.minsDone / days;
    const remaining = o.minsTotal - o.minsDone;
    if (minsPerActiveDay <= 0) return null;
    const activeDaysNeeded = remaining / minsPerActiveDay;
    // assume you study ~5 days a week
    return Math.max(0, Math.round((activeDaysNeeded / 5) * 10) / 10);
  }

  /* ---------- backup ---------- */
  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ai-training-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  function importJSON(file, cb) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        if (!data || typeof data !== "object" || !("stages" in data)) throw new Error("Not a progress file");
        state = { ...blank(), ...data };
        save();
        cb && cb(null);
      } catch (e) { cb && cb(e); }
    };
    r.readAsText(file);
  }
  function reset() { state = blank(); save(); }

  return {
    getStage, setStageStatus, setCheck, touchStage,
    recordQuiz, getQuiz,
    trackStats, overall, overallForRole, currentRole, roleTrackIds,
    readiness, weakAreas, streak, activeDays, paceEstimate,
    exportJSON, importJSON, reset,
    raw: () => state
  };
})();
