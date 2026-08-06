#!/usr/bin/env python3
"""Structural verification for the training site and the capstone.

    ./verify.py           site + capstone, exits non-zero if anything is broken
    ./verify.py --site    the HTML/quiz half only
    ./verify.py --code    the capstone half only
    ./verify.py -q        errors only, no warnings
    ./verify.py --list    print the checks and exit

Every check here exists because a real defect got through. The regex-based ones
are WARNINGS rather than errors because they produce false positives — an option
that correctly refutes a false claim reads like an option conceding it. Read
those; don't just clear them.

Run this before calling anything done, and after any edit that touches more than
one file.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent

# --------------------------------------------------------------------------- #
# what a stage page must contain. Matched against the markers the pages
# actually use, not against exact heading text — headings vary by stage.
# --------------------------------------------------------------------------- #
STAGE_BLOCKS = {
    "In one sentence": ["in one sentence"],
    "Why this matters": ["why this matters"],
    "Watch block":     ["watch this first", "watch &amp; read", "watch and read"],
    "A diagram":       ["<figure"],
    "Common mistakes": ["common mistake"],
    "Limits":          ["limits"],
    "Capstone":        ["capstone"],
    "Exercises":       ["exercise"],
    "Chapter quiz":    ['data-quiz='],
    "Interview qs":    ["interview question"],
    "Self-check":      ["self-check"],
    "Code or example": ["<pre", "<code"],
}

# Elements that are legitimately unclosed / self-closing, so nesting checks skip them.
VOID = {"br", "img", "input", "meta", "link", "hr", "source", "col",
        "path", "rect", "line", "circle", "ellipse", "polygon", "polyline",
        "text", "tspan", "marker", "use", "stop", "defs"}

CHECKS = """\
ERRORS
  html-malformed      a closing tag split across a newline, </tag/>, or attr="x""
  html-nesting        tags closed out of order, or left open at EOF
  svg-balance         <svg> count != </svg> count
  stage-blocks        a stage page missing one of the 12 required blocks
  track-stats         a track page hardcoding a stage count or hour total
  svg-offcanvas       a diagram element drawn outside its own viewBox
  link-broken         an internal href pointing at a file that isn't there
  script-missing      a <script src> pointing at a file that isn't there
  quiz-parse          a quiz bank that doesn't parse as JavaScript
  quiz-id             a bank registering under an id != its filename
  quiz-count          chapter bank < 10 questions, exam bank < 20
  quiz-orphan         a data-quiz mount with no matching bank
  quiz-no-correct     a question with no option marked correct
  quiz-mc-multi       single-choice with != 1 correct option
  quiz-all-correct    multi-select where EVERY option is correct (tests nothing)
  quiz-dup-option     the same option text twice in one question
  quiz-missing-parts  tf without `why`, short without `model` + `rubric`, no topic
  curriculum-page     curriculum lists a stage with no page or no quiz
  curriculum-orphan   a stage page that isn't in curriculum.js

CAPSTONE ERRORS
  py-syntax           a .py file that doesn't parse
  py-tests            the suite fails, or fails with no ANTHROPIC_API_KEY set
  prompt-escape       a prompt with no string from registry.ESCAPE_HATCHES
  prompt-version      a prompt folder with no vN.md, or a badly named version
  prompt-inline       a prompt-shaped string literal instead of a version file
  tool-arg-authz      a tool schema taking user_id/groups/role as an argument
  make-cli            a Makefile target calling a cli command that isn't there
  golden-json         a line in evals/golden/*.jsonl that isn't valid JSON
  env-undocumented    a CAREASSIST_* variable read in code but not in .env.example
  skill-frontmatter   a SKILL.md breaking the naming rules the course teaches
  code-path           a path named in README/Makefile/compose that doesn't exist

WARNINGS  (regex heuristics — read them, expect false positives)
  warn-negated        a CORRECT option whose explanation disowns it
  warn-thin-correct   a CORRECT option with a <4-word explanation
  warn-unhedged-pct   a specific percentage stated without hedging
  warn-svg-overlap    two diagram labels on one row that may collide (estimated)
  warn-slow-tests     the suite takes over a second (conventions say under)
  warn-untested       a src module no test file mentions
  warn-env-unused     a key in .env.example that no code reads
"""

CAPSTONE = ROOT / "capstone"


class Report:
    def __init__(self) -> None:
        self.errors: list[str] = []
        self.warnings: list[str] = []

    def err(self, check: str, where: str, detail: str = "") -> None:
        self.errors.append(f"{check:<20} {where}{'  ' + detail if detail else ''}")

    def warn(self, check: str, where: str, detail: str = "") -> None:
        self.warnings.append(f"{check:<20} {where}{'  ' + detail if detail else ''}")


# --------------------------------------------------------------------------- #
# markup
# --------------------------------------------------------------------------- #
def script_free(src: str) -> str:
    """Blank out <script>/<style> bodies, preserving newlines so line numbers
    still line up. Inline JS is not markup and must not be checked as if it were."""
    def blank(m: re.Match) -> str:
        return m.group(1) + re.sub(r"[^\n]", " ", m.group(2)) + m.group(3)
    return re.sub(r"(<(?:script|style)\b[^>]*>)(.*?)(</(?:script|style)>)",
                  blank, src, flags=re.S | re.I)


def check_markup(rep: Report, pages: list[Path]) -> None:
    """The check that was missing when a `</text\\n/>` shipped in switching-in.html.

    Browsers recover from it, which is exactly why it needs a machine to notice.
    """
    for f in pages:
        src = f.read_text()
        rel = f.relative_to(ROOT)

        for m in re.finditer(r"</[a-zA-Z][a-zA-Z0-9]*\s*\n", src):
            line = src[: m.start()].count("\n") + 1
            rep.err("html-malformed", f"{rel}:{line}", repr(src[m.start():m.start() + 30]))
        for m in re.finditer(r"</\s*[a-zA-Z][a-zA-Z0-9]*\s*/>", src):
            line = src[: m.start()].count("\n") + 1
            rep.err("html-malformed", f"{rel}:{line}", repr(m.group(0)))
        # A doubled closing quote — attr="1"" — which I produced by hand with a
        # careless regex replacement while fixing diagram geometry. Browsers
        # absorb it into the next attribute, so nine of them rendered fine.
        #
        # Scanned with <script> bodies blanked: a JS template literal such as
        # title="${x ? f(x) : ""}" is not malformed markup, and progress.html
        # has one. Newlines are kept so line numbers stay right.
        for m in re.finditer(r'\w+="[^"\n]*""', script_free(src)):
            line = src[: m.start()].count("\n") + 1
            rep.err("html-malformed", f"{rel}:{line}", repr(m.group(0)[:34]))

        if src.count("<svg") != src.count("</svg>"):
            rep.err("svg-balance", str(rel),
                    f"{src.count('<svg')} open / {src.count('</svg>')} close")

        # nesting: a hand-rolled stack, because we only care about gross errors
        stack: list[tuple[str, int]] = []
        for m in re.finditer(r"<(/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*?)(/?)>", src):
            closing, tag, attrs, selfclose = m.group(1), m.group(2).lower(), m.group(3), m.group(4)
            if tag in VOID or selfclose:
                continue
            line = src[: m.start()].count("\n") + 1
            if not closing:
                stack.append((tag, line))
            elif stack and stack[-1][0] == tag:
                stack.pop()
            elif any(t == tag for t, _ in stack):
                # closed out of order — unwind to it and report
                while stack and stack[-1][0] != tag:
                    bad, bl = stack.pop()
                    rep.err("html-nesting", f"{rel}:{bl}", f"<{bad}> never closed")
                if stack:
                    stack.pop()
            else:
                rep.err("html-nesting", f"{rel}:{line}", f"stray </{tag}>")
        for tag, line in stack:
            rep.err("html-nesting", f"{rel}:{line}", f"<{tag}> left open at EOF")


# --------------------------------------------------------------------------- #
# links, scripts, stage structure
# --------------------------------------------------------------------------- #
def check_pages(rep: Report, pages: list[Path], banks: set[str]) -> None:
    for f in pages:
        src = f.read_text()
        rel = f.relative_to(ROOT)

        for href in re.findall(r'href="([^"#?:${]+)"', src):
            if href.startswith(("http", "mailto")):
                continue
            if not (f.parent / href).exists():
                rep.err("link-broken", str(rel), href)

        for s in re.findall(r'<script src="([^"]+)"', src):
            if not (f.parent / s).exists():
                rep.err("script-missing", str(rel), s)

        # "review" is assembled at runtime from the learner's miss ledger — the
        # one mount that legitimately has no static bank. Scanned with script
        # bodies blanked so a querySelector('[data-quiz="…"]') string in page
        # JS isn't miscounted as a second mount.
        for qid in re.findall(r'data-quiz="([^"]+)"', script_free(src)):
            if qid not in banks and qid != "review":
                rep.err("quiz-orphan", str(rel), qid)


def check_svg_layout(rep: Report, pages: list[Path]) -> None:
    """Geometry checks on hand-authored diagrams.

    Both of these shipped: an annotation drawn at a negative x, entirely
    outside the viewBox and therefore invisible; and a heading long enough to
    run into the next column. Neither is visible in the source and neither
    breaks anything, so only a machine notices.

    Off-canvas is exact. Overlap is estimated from character count, so it is a
    warning — the real check is the browser, but this catches the gross cases.
    """
    # Advance width as a fraction of font-size. Measured over 2,346 real labels
    # in this site's diagrams: median 0.497, p90 0.546. The first version used
    # 0.55 — the p90 — which over-predicted width for most labels and left two
    # permanent false positives. A warning that always cries wolf gets ignored,
    # so this is the median plus a 4px tolerance below.
    CHAR_W = 0.50
    for f in pages:
        src = f.read_text()
        rel = f.relative_to(ROOT)
        for svg in re.finditer(r'viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"(.*?)</svg>',
                               src, re.S):
            w, h, body = float(svg.group(1)), float(svg.group(2)), svg.group(3)
            base = src[: svg.start()].count("\n") + 1

            for m in re.finditer(r"<(text|rect|circle)\b[^>]*>", body):
                tag, el = m.group(1), m.group(0)
                xs = [float(v) for v in re.findall(r'\b(?:x|cx)="(-?[\d.]+)"', el)]
                ys = [float(v) for v in re.findall(r'\b(?:y|cy)="(-?[\d.]+)"', el)]
                if any(v < 0 for v in xs + ys) or any(v > w for v in xs) \
                        or any(v > h for v in ys):
                    rep.err("svg-offcanvas", f"{rel}:{base}",
                            f"<{tag}> at x={xs} y={ys} outside 0..{w:g}/0..{h:g}")
            for m in re.finditer(r'\bd="([^"]*-\d[^"]*)"', body):
                rep.err("svg-offcanvas", f"{rel}:{base}",
                        f"path has negative coordinates: {m.group(1)[:44]!r}")

            # Labels close enough in y to collide: does one run into the next?
            # Grouping by EXACT y missed a 68px overlap in s38 whose two labels
            # sat at y=44 and y=50, so pairs within a line height are compared.
            items_all: list[tuple[float, float, str, float]] = []
            fonts = {c: float(s) for c, s in
                     re.findall(r"\.dgm\s+\.(\w+)\{font-size:([\d.]+)px", body)}
            for m in re.finditer(r'<text x="([\d.]+)" y="([\d.]+)"'
                                 r'(?:\s+class="([^"]*)")?[^>]*>(.*?)</text>', body, re.S):
                x, y, cls, txt = float(m.group(1)), float(m.group(2)), m.group(3) or "", m.group(4)
                if "transform" in m.group(0):
                    continue                      # rotated: geometry not estimable here
                txt = re.sub(r"<[^>]+>", "", txt)
                size = next((fonts[c] for c in cls.split() if c in fonts), 10.0)
                items_all.append((y, x, " ".join(txt.split()), len(txt) * size * CHAR_W))

            items_all.sort()
            for i, (y1, x1, t1, w1) in enumerate(items_all):
                for y2, x2, t2, _ in items_all[i + 1:]:
                    if y2 - y1 > 7:          # sorted by y, so nothing later is closer
                        break
                    if x1 <= x2 and x1 + w1 > x2 + 4:
                        rep.warn("warn-svg-overlap", f"{rel}:{base}",
                                 f"y={y1:g}/{y2:g}: {t1[:28]!r} may run into {t2[:24]!r}")


def check_track_stats(rep: Report) -> None:
    """Track pages must DERIVE their stage count and hours, never state them.

    Eight of eleven had silently drifted from curriculum.js after stages were
    added. Rather than correcting the numbers, layout.js now renders them — so
    the check is that nobody has typed one back in.
    """
    for f in sorted((ROOT / "tracks").glob("t*.html")):
        src = f.read_text()
        if 'id="trackStats"' not in src:
            rep.err("track-stats", f.name, "no #trackStats mount — stats can't be derived")
        for m in re.finditer(r'<div class="n">([^<]+)</div>\s*<div class="l">\s*'
                             r'(stages|estimated study time)', src):
            line = src[: m.start()].count("\n") + 1
            rep.err("track-stats", f"{f.name}:{line}",
                    f"hardcoded {m.group(2)} ({m.group(1)!r}) — derive it instead")


def check_stage_blocks(rep: Report, stages: list[Path]) -> None:
    for f in stages:
        low = f.read_text().lower()
        missing = [name for name, alts in STAGE_BLOCKS.items()
                   if not any(a in low for a in alts)]
        if missing:
            rep.err("stage-blocks", f.name, ", ".join(missing))


# --------------------------------------------------------------------------- #
# quiz banks
# --------------------------------------------------------------------------- #
DUMP = r"""
global.QUIZ = { register: (id, qs) => console.log(JSON.stringify([id, qs])) };
require(process.argv[1]);
"""


def load_bank(path: Path):
    out = subprocess.run(["node", "-e", DUMP, str(path)],
                         capture_output=True, text=True, cwd=ROOT)
    if out.returncode != 0:
        tail = out.stderr.strip().splitlines()
        return None, (tail[-1][:120] if tail else "unknown node error")
    return json.loads(out.stdout.strip()), None


NEGATES = re.compile(
    r"\bnot (a|an|the) (security|trust|reason|preference|risk|cause|problem|failure|defect)\b"
    r"|rather than a reason",
    re.I)
HEDGED = re.compile(
    r"rough|about|around|approx|~|depends|rule of thumb|up to|order of|floor|base rate"
    r"|confidence|hypothetic|e\.g\.|say ",
    re.I)


def check_quizzes(rep: Report) -> tuple[int, int]:
    chapter = exam = 0
    for path in sorted((ROOT / "quizzes").glob("*.js")):
        loaded, err = load_bank(path)
        if err:
            rep.err("quiz-parse", path.name, err)
            continue
        qid, questions = loaded
        is_exam = "exam" in path.stem

        if qid != path.stem:
            rep.err("quiz-id", path.name, f"registers as {qid!r}")
        if is_exam:
            exam += len(questions)
            if len(questions) < 20:
                rep.err("quiz-count", path.name, f"{len(questions)} < 20")
        else:
            chapter += len(questions)
            if len(questions) < 10:
                rep.err("quiz-count", path.name, f"{len(questions)} < 10")

        for i, q in enumerate(questions, 1):
            ref = f"{qid}.Q{i}"
            if not q.get("topic"):
                rep.err("quiz-missing-parts", ref, "no topic")
            if q.get("type") == "tf" and not q.get("why"):
                rep.err("quiz-missing-parts", ref, "tf without why")
            if q.get("type") == "short" and not (q.get("model") and q.get("rubric")):
                rep.err("quiz-missing-parts", ref, "short without model+rubric")

            options = q.get("options")
            if not options:
                continue

            correct = [o for o in options if o.get("correct")]
            if not correct:
                rep.err("quiz-no-correct", ref)
            if q.get("type") == "mc" and len(correct) != 1:
                rep.err("quiz-mc-multi", ref, f"{len(correct)} correct")
            if q.get("type") == "multi" and len(correct) == len(options):
                rep.err("quiz-all-correct", ref, "nothing to discriminate")

            texts = [o.get("t", "") for o in options]
            if len(set(texts)) != len(texts):
                rep.err("quiz-dup-option", ref)

            for o in correct:
                why = o.get("why", "")
                if NEGATES.search(why):
                    rep.warn("warn-negated", ref, why[:70])
                if len(why.split()) < 4:
                    rep.warn("warn-thin-correct", ref, f"{o.get('t','')[:40]!r} -> {why!r}")
                pcts = re.findall(r"\b(?:[2-9]\d|1\d\d)%", why)
                if pcts and not HEDGED.search(why):
                    rep.warn("warn-unhedged-pct", ref, f"{','.join(pcts)}  {why[:55]}")

    return chapter, exam


# --------------------------------------------------------------------------- #
# curriculum <-> files, both directions
# --------------------------------------------------------------------------- #
def check_curriculum(rep: Report, stages: list[Path]) -> None:
    src = (ROOT / "assets" / "curriculum.js").read_text()
    ids = re.findall(r'\{ id: "(s\d+)"', src)

    seen: set[str] = set()
    for sid in ids:
        if sid in seen:
            rep.err("curriculum-page", sid, "listed twice")
        seen.add(sid)
        if not (ROOT / "stages" / f"{sid}.html").exists():
            rep.err("curriculum-page", sid, "no stage page")
        if not (ROOT / "quizzes" / f"{sid}.js").exists():
            rep.err("curriculum-page", sid, "no quiz bank")

    for f in stages:
        if f.stem not in seen:
            rep.err("curriculum-orphan", f.name, "not in curriculum.js")


# --------------------------------------------------------------------------- #
# the capstone. Each check below is an invariant the codebase's own
# conventions skill states in prose — this is the machine-readable half.
# --------------------------------------------------------------------------- #
def py_files() -> list[Path]:
    return sorted(p for p in CAPSTONE.rglob("*.py")
                  if not any(part in {".venv", "__pycache__", "build",
                                      "careassist.egg-info"}
                             for part in p.parts))


def interpreter() -> str:
    """The capstone's own venv if `make setup` has been run, else this one."""
    venv = CAPSTONE / ".venv" / "bin" / "python"
    return str(venv) if venv.exists() else sys.executable


def check_py_syntax(rep: Report, files: list[Path]) -> None:
    import ast
    for f in files:
        try:
            ast.parse(f.read_text(), filename=str(f))
        except SyntaxError as e:
            rep.err("py-syntax", f"{f.relative_to(ROOT)}:{e.lineno}", str(e.msg))


def check_py_tests(rep: Report) -> tuple[str, float]:
    """Runs the suite with the key deliberately unset.

    The conventions promise the whole thing works offline; the only way to keep
    that true is to test it the way a reader without a key will run it.
    """
    import os
    import time

    env = {k: v for k, v in os.environ.items() if k != "ANTHROPIC_API_KEY"}
    t0 = time.monotonic()
    out = subprocess.run([interpreter(), "-m", "pytest", "-q"],
                         cwd=CAPSTONE, capture_output=True, text=True, env=env)
    elapsed = time.monotonic() - t0
    tail = (out.stdout + out.stderr).strip().splitlines()
    summary = next((l for l in reversed(tail) if "passed" in l or "error" in l
                    or "failed" in l), "no pytest output")
    if out.returncode != 0:
        rep.err("py-tests", "offline run", summary.strip())
        for line in tail:
            if line.startswith("FAILED") or line.startswith("ERROR"):
                rep.err("py-tests", line.split()[0], " ".join(line.split()[1:])[:90])
    elif elapsed > 1.0:
        rep.warn("warn-slow-tests", f"{elapsed:.1f}s", "conventions say under a second")
    return summary.strip(), elapsed


def escape_hatches() -> tuple[str, ...]:
    """Read them out of the registry rather than duplicating the list here —
    a copy would drift, and this check would then pass while being wrong."""
    import ast
    src = (CAPSTONE / "src" / "careassist" / "prompts" / "registry.py").read_text()
    for node in ast.walk(ast.parse(src)):
        if (isinstance(node, ast.Assign)
                and any(getattr(t, "id", None) == "ESCAPE_HATCHES" for t in node.targets)):
            return tuple(ast.literal_eval(node.value))
    return ()


PROMPT_TRIGGER = re.compile(
    r"you are (a|an|the) |answer only|use only the|respond with (only|a json)"
    r"|do not (invent|make up)", re.I)


def inline_prompt_literals(path: Path):
    """String literals that look like prompts and are NOT docstrings.

    Doing this with a regex first gave two false positives — the pattern ran
    past a closing triple-quote into the code below it. The parser knows the
    difference between a docstring and a prompt; a regex over source does not.
    """
    import ast

    tree = ast.parse(path.read_text(), filename=str(path))
    docstrings = set()
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.ClassDef, ast.FunctionDef,
                             ast.AsyncFunctionDef)):
            body = getattr(node, "body", None)
            if (body and isinstance(body[0], ast.Expr)
                    and isinstance(body[0].value, ast.Constant)
                    and isinstance(body[0].value.value, str)):
                docstrings.add(id(body[0].value))

    for node in ast.walk(tree):
        if (isinstance(node, ast.Constant) and isinstance(node.value, str)
                and id(node) not in docstrings and len(node.value) >= 120
                and PROMPT_TRIGGER.search(node.value)):
            yield node.lineno


def check_prompts(rep: Report) -> int:
    root = CAPSTONE / "src" / "careassist" / "prompts"
    hatches = escape_hatches()
    if not hatches:
        rep.err("prompt-escape", "registry.py", "could not read ESCAPE_HATCHES")
        return 0

    count = 0
    for folder in sorted(p for p in root.iterdir() if p.is_dir()
                         and not p.name.startswith(("_", "."))):
        versions = sorted(folder.glob("*.md"))
        if not versions:
            rep.err("prompt-version", folder.name, "no version files")
        for v in versions:
            count += 1
            if not re.fullmatch(r"v\d+", v.stem):
                rep.err("prompt-version", f"{folder.name}/{v.name}",
                        "not named vN.md, so it can't be ordered")
            body = v.read_text()
            if not any(h in body for h in hatches):
                rep.err("prompt-escape", f"{folder.name}/{v.stem}",
                        "no way for the model to decline — it can only invent")

    # "never inline strings" is the rule; this is the check for it.
    for f in py_files():
        if "prompts/registry.py" in str(f) or "/tests/" in str(f):
            continue
        for line in inline_prompt_literals(f):
            rep.err("prompt-inline", f"{f.relative_to(ROOT)}:{line}",
                    "looks like a prompt; belongs in prompts/<name>/vN.md")
    return count


AUTHZ_ARGS = {"user_id", "groups", "role", "roles", "permissions", "acl", "tenant"}


def check_tool_authz(rep: Report) -> int:
    """The bug this exists for: a tool that accepts the caller's groups as an
    argument is a tool whose authorisation is written by the model."""
    probe = r"""
import json
from careassist.agents.tools import TOOLS
print(json.dumps({n: list((t.schema.get("properties") or {}).keys())
                  for n, t in TOOLS.items()}))
"""
    out = subprocess.run([interpreter(), "-c", probe],
                         cwd=CAPSTONE, capture_output=True, text=True)
    n = 0
    if out.returncode == 0:
        for name, props in json.loads(out.stdout).items():
            n += 1
            for bad in sorted(AUTHZ_ARGS.intersection(props)):
                rep.err("tool-arg-authz", f"agents/tools.py::{name}",
                        f"takes {bad!r} as an argument; enforce on the session")
    else:
        rep.warn("warn-untested", "agents/tools.py",
                 "could not import to introspect tools — run `make setup`")

    # The MCP server may not have its optional dependency installed, so read it.
    server = CAPSTONE / "mcp" / "server.py"
    if server.exists():
        for m in re.finditer(r'"(\w+)"\s*:\s*\{\s*"type"\s*:', server.read_text()):
            if m.group(1) in AUTHZ_ARGS:
                line = server.read_text()[: m.start()].count("\n") + 1
                rep.err("tool-arg-authz", f"mcp/server.py:{line}",
                        f"schema property {m.group(1)!r}; the session is fixed server-side")
    return n


def check_capstone_wiring(rep: Report) -> None:
    import ast

    cli = (CAPSTONE / "src" / "careassist" / "cli.py").read_text()
    commands: set[str] = set()
    for node in ast.walk(ast.parse(cli)):
        if (isinstance(node, ast.Assign)
                and any(getattr(t, "id", None) == "COMMANDS" for t in node.targets)
                and isinstance(node.value, ast.Dict)):
            commands = {k.value for k in node.value.keys if isinstance(k, ast.Constant)}

    makefile = (CAPSTONE / "Makefile").read_text()
    for cmd in re.findall(r"careassist\.cli\s+(\w+)", makefile):
        if commands and cmd not in commands:
            rep.err("make-cli", f"make target -> cli {cmd}", "not in COMMANDS")

    # Paths named in the docs. A moved file leaves a confident wrong instruction.
    for doc in ("README.md", "Makefile", "docker-compose.yml"):
        path = CAPSTONE / doc
        if not path.exists():
            continue
        for ref in set(re.findall(r"(?<![\w/.])((?:src|tests|evals|mcp|migrations"
                                  r"|studio|docs)/[\w./-]*\w)", path.read_text())):
            if ref.endswith((".py", ".md", ".sql", ".jsonl", ".json", ".yml")) \
                    and not (CAPSTONE / ref).exists():
                rep.err("code-path", doc, ref)

    for f in sorted((CAPSTONE / "evals" / "golden").glob("*.jsonl")):
        for i, line in enumerate(f.read_text().splitlines(), 1):
            if not line.strip():
                continue
            try:
                json.loads(line)
            except json.JSONDecodeError as e:
                rep.err("golden-json", f"{f.relative_to(ROOT)}:{i}", str(e)[:70])


def check_env(rep: Report) -> None:
    read = set()
    for f in py_files():
        read |= set(re.findall(r'["\'](CAREASSIST_\w+|ANTHROPIC_API_KEY)["\']',
                               f.read_text()))
    documented = set(re.findall(r"^(\w+)=", (CAPSTONE / ".env.example").read_text(),
                                re.M))
    for k in sorted(read - documented):
        rep.err("env-undocumented", ".env.example", f"{k} is read but not listed")
    for k in sorted(documented - read):
        rep.warn("warn-env-unused", ".env.example", f"{k} is listed but nothing reads it")


def check_skills(rep: Report) -> int:
    """The course teaches these rules; its own skills should obey them."""
    skills = sorted((CAPSTONE / ".claude" / "skills").glob("*/SKILL.md"))
    for f in skills:
        src = f.read_text()
        where = f"{f.parent.name}/SKILL.md"
        m = re.match(r"^---\n(.*?)\n---\n", src, re.S)
        if not m:
            rep.err("skill-frontmatter", where, "no YAML frontmatter")
            continue
        front = m.group(1)
        name = re.search(r"^name:\s*(.+)$", front, re.M)
        desc = re.search(r"^description:\s*(.+(?:\n\s+.+)*)$", front, re.M)
        if not name:
            rep.err("skill-frontmatter", where, "no name")
        else:
            n = name.group(1).strip()
            if n != f.parent.name:
                rep.err("skill-frontmatter", where, f"name {n!r} != folder name")
            if len(n) > 64:
                rep.err("skill-frontmatter", where, f"name is {len(n)} chars, max 64")
            if not re.fullmatch(r"[a-z0-9-]+", n):
                rep.err("skill-frontmatter", where, "name must be lowercase/digits/hyphens")
            if re.search(r"anthropic|claude", n, re.I):
                rep.err("skill-frontmatter", where, "name may not contain anthropic/claude")
        if not desc:
            rep.err("skill-frontmatter", where, "no description")
        elif len(desc.group(1)) > 1024:
            rep.err("skill-frontmatter", where,
                    f"description is {len(desc.group(1))} chars, max 1024")
        elif " when " not in desc.group(1).lower():
            rep.warn("warn-untested", where,
                     "description says what but not when — it won't get triggered")
    return len(skills)


def check_test_coverage(rep: Report) -> None:
    tests = "\n".join(p.read_text() for p in (CAPSTONE / "tests").glob("*.py"))
    for f in py_files():
        if "/tests/" in str(f) or f.name == "__init__.py":
            continue
        mod = f.stem
        if mod not in tests:
            rep.warn("warn-untested", str(f.relative_to(ROOT)), "no test mentions it")


# --------------------------------------------------------------------------- #
def main() -> int:
    argv = sys.argv[1:]
    if "--list" in argv:
        print(CHECKS)
        return 0
    quiet = "-q" in argv or "--quiet" in argv
    do_site = "--code" not in argv
    do_code = "--site" not in argv and CAPSTONE.exists()

    rep = Report()
    pages: list[Path] = []
    stages: list[Path] = []
    chapter = exam = diagrams = 0

    if do_site:
        pages = sorted(p for p in list(ROOT.glob("*.html")) + list(ROOT.glob("*/*.html"))
                       if ".venv" not in str(p))
        stages = sorted((ROOT / "stages").glob("s*.html"))
        banks = {p.stem for p in (ROOT / "quizzes").glob("*.js")}

        check_markup(rep, pages)
        check_svg_layout(rep, pages)
        check_pages(rep, pages, banks)
        check_stage_blocks(rep, stages)
        check_track_stats(rep)
        check_curriculum(rep, stages)
        chapter, exam = check_quizzes(rep)
        diagrams = sum(p.read_text().count("<svg") for p in pages)

    modules: list[Path] = []
    prompts = tools = skills = 0
    tests_line, tests_secs = "", 0.0
    if do_code:
        modules = py_files()
        check_py_syntax(rep, modules)
        prompts = check_prompts(rep)
        tools = check_tool_authz(rep)
        check_capstone_wiring(rep)
        check_env(rep)
        skills = check_skills(rep)
        check_test_coverage(rep)
        tests_line, tests_secs = check_py_tests(rep)   # slowest, so last

    bold = "\033[1m" if sys.stdout.isatty() else ""
    red = "\033[31m" if sys.stdout.isatty() else ""
    yellow = "\033[33m" if sys.stdout.isatty() else ""
    green = "\033[32m" if sys.stdout.isatty() else ""
    reset = "\033[0m" if sys.stdout.isatty() else ""

    print(f"\n  {bold}structural check{reset}")
    if do_site:
        print(f"  site      {len(pages)} pages · {len(stages)} stages · {diagrams} diagrams")
        print(f"            {chapter} chapter + {exam} exam = {chapter + exam} questions")
    if do_code:
        print(f"  capstone  {len(modules)} modules · {prompts} prompt versions · "
              f"{tools} tools · {skills} skills")
        print(f"            {tests_line}  ({tests_secs:.1f}s, offline)")
    print()

    if rep.errors:
        print(f"  {red}{bold}{len(rep.errors)} ERROR(S){reset}")
        for e in rep.errors:
            print(f"    {e}")
        print()

    if rep.warnings and not quiet:
        print(f"  {yellow}{len(rep.warnings)} warning(s){reset} — heuristic, expect false positives")
        for w in rep.warnings:
            print(f"    {w}")
        print()

    if not rep.errors:
        extra = "" if not rep.warnings else f" ({len(rep.warnings)} warnings)"
        print(f"  {green}no structural errors{reset}{extra}\n")

    return 1 if rep.errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
