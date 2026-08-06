/* ============================================================
   layout.js — shared chrome for every page.
   Reads <body data-root=".." data-stage="s01" data-track="t0">.
   ============================================================ */

(() => {
  const body = document.body;
  const ROOT = body.dataset.root || ".";
  const stageId = body.dataset.stage || null;
  const trackId = body.dataset.track || null;
  const r = p => `${ROOT}/${p}`.replace(/\/{2,}/g, "/");

  /* ---------- theme ---------- */
  const savedTheme = localStorage.getItem("aise-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  function toggleTheme() {
    const cur = document.documentElement.dataset.theme
      || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("aise-theme", next);
  }

  /* ---------- header ---------- */
  /* Grouped nav: top-level links plus dropdown menus.
     Courses comes from CURRICULUM (loaded on every page) so it never goes stale.
     Roles ids are stable; kept as a static list because roles.js isn't loaded everywhere. */
  const ROLE_LINKS = [
    ["solution-engineer", "🚀 AI Solution Engineer"],
    ["delivery-manager", "🧭 AI Program / Delivery Manager"],
    ["product-manager", "🧩 AI Product Manager"],
    ["engineering-manager", "🧑‍💼 AI Engineering Manager"],
    ["solutions-architect", "🏛 Solutions Architect / FDE"],
    ["data-engineer", "🛢 AI Data Engineer"],
    ["mlops-engineer", "⚙️ MLOps / Platform Engineer"],
    ["business-analyst", "📋 AI Business Analyst"],
    ["ml-engineer", "🔬 ML Engineer / Researcher"]
  ];
  const nav = [
    ["index.html", "Home"],
    ["start.html", "Start here"],
    ["progress.html", "Progress"],
    { label: "Courses", items: (typeof CURRICULUM !== "undefined" ? CURRICULUM.tracks : [])
        .map(t => [`tracks/${t.id}.html`, `${t.emoji} ${t.name}`]) },
    { label: "Roles", items: ROLE_LINKS.map(([id, name]) => [`roles/${id}.html`, name]) },
    { label: "Reference", items: [
      ["model-atlas.html", "Model atlas"],
      ["ml-reference.html", "ML reference"],
      ["model-playbook.html", "Model playbook"],
      ["rag-reference.html", "RAG reference"],
      ["finops-reference.html", "FinOps reference"],
      ["ai-lifecycle.html", "AI lifecycle"],
      ["glossary.html", "Glossary"],
      ["spec-driven.html", "Spec-driven"],
      ["resources.html", "Resources"]
    ]},
    { label: "Career", items: [
      ["review.html", "Review — drill your misses"],
      ["rehearse.html", "Interview rehearsal"],
      ["usecases.html", "Use cases"],
      ["system-design.html", "System-design drills"],
      ["ai-pm-playbook.html", "AI PM playbook"],
      ["switching-in.html", "Switching in"],
      ["final-exam.html", "Final exam"]
    ]}
  ];
  const here = location.pathname.split("/").pop();
  const isHere = h => here === h.split("/").pop();
  const navLink = ([h, t]) => `<a href="${r(h)}" class="${isHere(h) ? "current" : ""}">${t}</a>`;
  const navHTML = nav.map(item => {
    if (Array.isArray(item)) return navLink(item);
    const open = item.items.some(([h]) => isHere(h));
    return `<div class="nav-group ${open ? "current-group" : ""}">
      <button type="button" class="nav-group-btn ${open ? "current" : ""}" aria-haspopup="true" aria-expanded="false">${item.label} <span class="chev">▾</span></button>
      <div class="nav-menu" role="menu">${item.items.map(navLink).join("")}</div>
    </div>`;
  }).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="inner">
      <a class="brand" href="${r("index.html")}">AI-<span>ready</span></a>
      ${(() => {
        let n = null; try { n = localStorage.getItem("airready-role-name"); } catch (e) {}
        return n ? `<a class="pill" href="${r("index.html")}" title="Change role" style="text-decoration:none;white-space:nowrap">${n}</a>` : "";
      })()}
      <div class="header-spacer"></div>
      <nav class="header-links">
        ${navHTML}
      </nav>
      <button class="icon-btn" id="searchBtn" title="Search (press /)" aria-label="Search">🔍</button>
      <button class="icon-btn" id="menuBtn" title="Menu" aria-label="Menu">☰</button>
      <button class="icon-btn" id="themeBtn" title="Light / dark" aria-label="Toggle theme">◐</button>
    </div>
    <div class="header-progress"><i id="hdrBar"></i></div>`;
  body.prepend(header);
  header.querySelector("#themeBtn").addEventListener("click", toggleTheme);
  header.querySelector("#menuBtn").addEventListener("click", () =>
    header.querySelector(".header-links").classList.toggle("open"));
  /* dropdowns: click toggles (touch), outside click closes; hover handled in CSS */
  header.querySelectorAll(".nav-group-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const g = btn.parentElement;
      const was = g.classList.contains("open");
      header.querySelectorAll(".nav-group.open").forEach(x => x.classList.remove("open"));
      g.classList.toggle("open", !was);
      btn.setAttribute("aria-expanded", String(!was));
    });
  });
  document.addEventListener("click", () =>
    header.querySelectorAll(".nav-group.open").forEach(x => x.classList.remove("open")));

  function paintHeaderBar() {
    const o = Progress.overall();
    const bar = document.getElementById("hdrBar");
    if (bar) bar.style.width = o.pct + "%";
  }
  paintHeaderBar();
  document.addEventListener("progress:changed", paintHeaderBar);

  /* ---------- favicon + meta description ---------- */
  if (!document.querySelector("link[rel~='icon']")) {
    const fav = document.createElement("link");
    fav.rel = "icon";
    fav.href = "data:image/svg+xml," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🎯</text></svg>');
    document.head.appendChild(fav);
  }
  if (!document.querySelector("meta[name='description']")) {
    const md = document.createElement("meta");
    md.name = "description";
    md.content = "AI-ready — pick your target AI role and follow a beginner-to-job-ready training route: courses, role kits, interview preparation and worked use cases.";
    document.head.appendChild(md);
  }

  /* ---------- breadcrumb on stage pages ---------- */
  if (stageId && typeof CURRICULUM !== "undefined") {
    const tr = CURRICULUM.tracks.find(t => t.stages.some(s => s.id === stageId));
    const st = tr && tr.stages.find(s => s.id === stageId);
    const page = document.querySelector(".page");
    if (tr && st && page) {
      const bc = document.createElement("nav");
      bc.setAttribute("aria-label", "Breadcrumb");
      bc.className = "meta";
      bc.style.cssText = "margin-bottom:.8rem;font-size:.85rem";
      const idx = tr.stages.indexOf(st) + 1;
      bc.innerHTML = `<a href="${r("index.html")}">Home</a> › <a href="${r("tracks/" + tr.id + ".html")}">${tr.emoji} ${tr.name}</a> › <span>Stage ${idx} of ${tr.stages.length}</span>`;
      page.prepend(bc);
    }
  }

  /* ---------- site search (press / or the 🔍 button) ---------- */
  function buildSearchIndex() {
    const items = [];
    if (typeof CURRICULUM !== "undefined") {
      CURRICULUM.tracks.forEach(t => {
        items.push({ label: `${t.emoji} ${t.name}`, meta: "track", href: `tracks/${t.id}.html` });
        t.stages.forEach(s => items.push({ label: s.title, meta: `stage · ${t.name}`, href: `stages/${s.id}.html` }));
      });
    }
    ROLE_LINKS.forEach(([id, name]) => items.push({ label: name, meta: "role kit", href: `roles/${id}.html` }));
    [["rag-reference.html","RAG reference"],["ml-reference.html","ML reference"],
     ["model-playbook.html","Model playbook"],["finops-reference.html","FinOps reference"],
     ["ai-lifecycle.html","AI lifecycle"],["glossary.html","Glossary"],["model-atlas.html","Model atlas"],
     ["usecases.html","Use-case gallery"],["system-design.html","System-design drills"],["resources.html","Resources"],
     ["ai-pm-playbook.html","AI PM playbook"],["switching-in.html","Switching in"],["final-exam.html","Final assessment"],
     ["spec-driven.html","Spec-driven development"],["progress.html","Progress dashboard"],
     ["start.html","Start here — how to study"],["review.html","Review — drill your misses"],
     ["rehearse.html","Interview rehearsal"]]
      .forEach(([h, l]) => items.push({ label: l, meta: "page", href: h }));
    return items;
  }
  let searchEl = null;
  function openSearch() {
    if (searchEl) { searchEl.querySelector("input").focus(); return; }
    const idx = buildSearchIndex();
    searchEl = document.createElement("div");
    searchEl.className = "search-overlay";
    searchEl.innerHTML = `<div class="search-box" role="dialog" aria-label="Site search">
      <input type="search" placeholder="Search tracks, stages, roles, references…" aria-label="Search query">
      <div class="search-results" role="listbox"></div></div>`;
    document.body.appendChild(searchEl);
    const input = searchEl.querySelector("input");
    const out = searchEl.querySelector(".search-results");
    function paintResults(q) {
      const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      const hits = !terms.length ? [] : idx.filter(i =>
        terms.every(t => (i.label + " " + i.meta).toLowerCase().includes(t))).slice(0, 12);
      out.innerHTML = hits.length
        ? hits.map(h => `<a href="${r(h.href)}" role="option"><span>${h.label}</span><span class="meta">${h.meta}</span></a>`).join("")
        : (q ? '<div class="meta" style="padding:.6rem .8rem">No matches.</div>' : "");
    }
    input.addEventListener("input", () => paintResults(input.value));
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { const a = out.querySelector("a"); if (a) a.click(); }
      if (e.key === "Escape") closeSearch();
    });
    searchEl.addEventListener("click", e => { if (e.target === searchEl) closeSearch(); });
    input.focus();
  }
  function closeSearch() { if (searchEl) { searchEl.remove(); searchEl = null; } }
  header.querySelector("#searchBtn").addEventListener("click", openSearch);
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !e.metaKey && !e.ctrlKey) {
      e.preventDefault(); openSearch();
    }
  });

  /* ---------- copy buttons on code blocks ---------- */
  document.querySelectorAll("pre").forEach(pre => {
    const head = pre.previousElementSibling;
    const target = head && head.classList.contains("cb-head") ? head : null;
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "copy";
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(pre.innerText).then(() => {
        btn.textContent = "copied"; btn.classList.add("done");
        setTimeout(() => { btn.textContent = "copy"; btn.classList.remove("done"); }, 1400);
      }).catch(() => { btn.textContent = "select manually"; });
    });
    if (target) target.appendChild(btn);
    else {
      const wrap = document.createElement("div");
      wrap.className = "codeblock";
      const h = document.createElement("div");
      h.className = "cb-head";
      h.innerHTML = `<span>${pre.dataset.lang || "code"}</span>`;
      h.appendChild(btn);
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(h);
      wrap.appendChild(pre);
    }
  });

  /* ---------- wide content ---------- */
  /* Wrap tables so they scroll internally. Done here rather than in every page
     so it can't be forgotten on the next one written. */
  document.querySelectorAll("table").forEach(tbl => {
    if (tbl.parentElement && tbl.parentElement.classList.contains("table-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    tbl.parentNode.insertBefore(wrap, tbl);
    wrap.appendChild(tbl);
  });

  /* ---------- stage-page extras ---------- */
  if (stageId) {
    Progress.touchStage(stageId);

    // persist self-check checkboxes
    document.querySelectorAll('.checklist input[type="checkbox"][data-check]').forEach(cb => {
      const id = cb.dataset.check;
      cb.checked = !!Progress.getStage(stageId).checks[id];
      cb.addEventListener("change", () => Progress.setCheck(stageId, id, cb.checked));
    });

    // mark-complete control
    const mount = document.getElementById("stageComplete");
    if (mount) {
      const paint = () => {
        const st = Progress.getStage(stageId).status;
        const q = Progress.getQuiz(stageId);
        mount.innerHTML = `
          <div class="card" style="display:flex;gap:.8rem;align-items:center;flex-wrap:wrap">
            <div style="flex:1;min-width:200px">
              <strong>Stage status:</strong>
              <span class="pill ${st === "done" ? "ok" : st === "in-progress" ? "warn" : ""}">${st.replace("-", " ")}</span>
              ${q ? `<span class="pill ${q.best >= 85 ? "ok" : q.best >= 70 ? "warn" : "bad"}">quiz best ${q.best}%</span>`
                  : `<span class="pill">quiz not taken</span>`}
            </div>
            <button class="btn ${st === "done" ? "ghost" : ""}" id="mcBtn">
              ${st === "done" ? "Mark as not done" : "Mark stage complete"}
            </button>
          </div>`;
        mount.querySelector("#mcBtn").addEventListener("click", () => {
          Progress.setStageStatus(stageId, Progress.getStage(stageId).status === "done" ? "in-progress" : "done");
          paint();
        });
      };
      paint();
    }

    // prev / next pager
    const idx = CURRICULUM.stageIndex(stageId);
    const prev = idx > 0 ? CURRICULUM.allStages[idx - 1] : null;
    const next = idx >= 0 && idx < CURRICULUM.allStages.length - 1 ? CURRICULUM.allStages[idx + 1] : null;
    const pmount = document.getElementById("pager");
    if (pmount) {
      pmount.className = "pager";
      pmount.innerHTML = `
        ${prev ? `<a href="${prev.id}.html"><div class="dir">← Previous</div><div class="ttl">${prev.title}</div></a>` : "<span></span>"}
        ${next ? `<a class="next" href="${next.id}.html"><div class="dir">Next →</div><div class="ttl">${next.title}</div></a>` : "<span></span>"}`;
    }
  }

  /* ---------- track-page extras ---------- */
  if (trackId) {
    /* Stage count and study time are DERIVED, never typed into the page. They
       were hardcoded until eight of eleven track pages had drifted from the
       curriculum after stages were added. A number a human has to remember to
       update is a number that will be wrong. */
    const statMount = document.getElementById("trackStats");
    if (statMount) {
      const t = CURRICULUM.trackById(trackId);
      const hrs = t.stages.reduce((a, s) => a + (s.mins || 0), 0) / 60;
      statMount.className = "grid c3";
      statMount.style.marginBottom = "1.4rem";
      statMount.innerHTML = `
        <div class="stat"><div class="n">${t.stages.length}</div><div class="l">stages</div></div>
        <div class="stat"><div class="n">${hrs.toFixed(hrs % 1 ? 1 : 0)}h</div><div class="l">estimated study time</div></div>
        <div class="stat"><div class="n">${t.weeks}</div><div class="l">at ~2 hrs/day</div></div>`;
    }

    const mount = document.getElementById("trackStages");
    if (mount) {
      const t = CURRICULUM.trackById(trackId);
      const paint = () => {
        mount.innerHTML = t.stages.map((s, i) => {
          const st = Progress.getStage(s.id);
          const q = Progress.getQuiz(s.id);
          const dot = st.status === "done" ? "✅" : st.status === "in-progress" ? "🟡" : "⚪";
          return `<a class="card" href="../stages/${s.id}.html" style="margin-bottom:.7rem">
            <div style="display:flex;gap:.7rem;align-items:baseline">
              <span>${dot}</span>
              <div style="flex:1">
                <div style="font-weight:650">${i + 1}. ${s.title}</div>
                <div class="meta">${s.mins} min${q ? ` · quiz best ${q.best}%` : ""}</div>
              </div>
            </div></a>`;
        }).join("");
      };
      paint();
      document.addEventListener("progress:changed", paint);
    }

    /* Track pager: prev/next within the learner's ROLE FLOW when a role is
       chosen — so finishing a track exam is never a dead end — falling back
       to curriculum order when no role is set or ROLES isn't loaded. */
    const tmount = document.getElementById("pager");
    if (tmount) {
      let seq = CURRICULUM.tracks.map(t => t.id);
      let seqLabel = "course order";
      try {
        const roleId = localStorage.getItem("airready-role");
        if (roleId && typeof ROLES !== "undefined") {
          const role = ROLES.byId(roleId);
          if (role) {
            const rseq = role.flow.filter(s => s.track).map(s => s.track);
            if (rseq.includes(trackId)) { seq = rseq; seqLabel = "your route"; }
          }
        }
      } catch (e) {}
      const i = seq.indexOf(trackId);
      const prevT = i > 0 ? CURRICULUM.trackById(seq[i - 1]) : null;
      const nextT = i >= 0 && i < seq.length - 1 ? CURRICULUM.trackById(seq[i + 1]) : null;
      tmount.className = "pager";
      tmount.innerHTML = `
        ${prevT ? `<a href="${prevT.id}.html"><div class="dir">← Previous in ${seqLabel}</div><div class="ttl">${prevT.emoji} ${prevT.name}</div></a>` : "<span></span>"}
        ${nextT ? `<a class="next" href="${nextT.id}.html"><div class="dir">Next in ${seqLabel} →</div><div class="ttl">${nextT.emoji} ${nextT.name}</div></a>`
                : `<a class="next" href="${r("progress.html")}"><div class="dir">Route complete →</div><div class="ttl">📈 Check your readiness</div></a>`}`;
    }
  }

  /* ---------- footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    Personal training material · built from the AI Innovation Engineer job description.<br>
    Your progress is stored only in this browser — <a href="${r("progress.html")}">export a backup</a>.`;
  body.appendChild(footer);

  /* ---------- quizzes ---------- */
  // note: `const QUIZ` in a classic script is NOT a window property — check the binding itself
  if (typeof QUIZ !== "undefined") QUIZ.init();
})();
