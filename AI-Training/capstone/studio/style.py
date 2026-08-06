"""The style block — Stage 20.

The single most useful artefact in AI image and video work. One frozen string,
appended to every shot prompt, so twelve shots look like one film instead of
twelve unrelated images.

Nothing here calls an API. Prompt craft transfers between tools; this file is
the craft, and it stays useful when the model you used is retired.

    python studio/style.py            print the shot list with full prompts
    python studio/style.py --budget   print the time and cost estimate
"""
from __future__ import annotations

import sys
from dataclasses import dataclass

# --------------------------------------------------------------------------- #
# The style bible. Change it here, and every shot changes together.
# --------------------------------------------------------------------------- #
STYLE = (
    "cinematic documentary still, 35mm anamorphic, shallow depth of field, "
    "soft diffused daylight through large windows, muted teal and warm amber "
    "palette, gentle film grain, natural skin tones, no text, no watermark"
)

NEGATIVE = (
    "text, watermark, logo, extra fingers, deformed hands, plastic skin, "
    "oversaturated, harsh flash, fisheye, low resolution"
)

# Seeds are the reproducibility mechanism. Record them or you cannot iterate —
# you can only re-roll. Same seed + same prompt = the same image.
SEED = 20260726


@dataclass(frozen=True)
class Character:
    tag: str
    sheet: str          # frozen description, reused verbatim in every shot


CAST = [
    Character("MAYA", "Maya, 42, South Asian woman, shoulder-length black hair "
                      "tied back, navy scrubs with a hospital lanyard, "
                      "wire-frame glasses, calm and tired"),
    Character("DEV", "Dev, 29, Black man, short fade, grey hoodie over a "
                     "collared shirt, thin silver watch, alert and quick"),
]

SHEETS = {c.tag: c.sheet for c in CAST}


@dataclass(frozen=True)
class Shot:
    n: int
    beat: str
    subject: str
    camera: str         # motion language — this is what a video model reads
    duration_s: int
    cast: tuple[str, ...] = ()

    def image_prompt(self) -> str:
        """Still frame first. Cheap to iterate, and it becomes the video's
        first frame — which is how you keep a character consistent."""
        who = " ".join(SHEETS[t] for t in self.cast)
        parts = [p for p in (who, self.subject, STYLE) if p]
        return ". ".join(parts)

    def video_prompt(self) -> str:
        """Describe camera and subject motion separately. Models conflate them
        if you don't, and you get a pan that drags the subject with it."""
        return f"{self.subject}. Camera: {self.camera}. Subject motion: subtle, natural. {STYLE}"


SHOTS = [
    Shot(1, "The problem", "a nurse at a cluttered workstation late in a shift, "
         "three screens open, a printed guideline folder beside the keyboard",
         "slow push in from a wide two-shot to a medium", 5, ("MAYA",)),
    Shot(2, "The scale", "close on a stack of printed clinical guidelines, "
         "sticky-notes marking a dozen pages",
         "static, rack focus from the front page to the stack behind", 4),
    Shot(3, "The ask", "the nurse typing a short question into a plain search box "
         "on a clean interface, screen light on her face",
         "over-the-shoulder, slight handheld drift", 5, ("MAYA",)),
    Shot(4, "The answer", "the interface returning a short answer with two "
         "numbered citation chips beneath it",
         "static macro on the screen, no camera movement", 4),
    Shot(5, "The check", "the nurse clicking a citation and the source paragraph "
         "opening beside the answer, her expression easing",
         "slow dolly right, following the eyeline", 5, ("MAYA",)),
    Shot(6, "The gate", "an engineer at a second desk reviewing an approval "
         "queue, one item highlighted and pending",
         "medium static, shallow focus, background bokeh of the ward", 5, ("DEV",)),
    Shot(7, "The point", "the nurse and the engineer talking briefly by a window, "
         "the ward soft-focus behind them",
         "wide, locked off, natural handheld breathing", 6, ("MAYA", "DEV")),
    Shot(8, "The close", "empty workstation at end of shift, screen dimmed, "
         "morning light rising",
         "static wide, very slow fade to white", 6),
]

VOICEOVER = [
    (1, "A clinical guideline is only useful if someone can find the right line in it."),
    (2, "There are four hundred pages of them, and they changed last month."),
    (3, "So we built something that reads them for you."),
    (4, "It answers in one paragraph, and it shows you where the answer came from."),
    (5, "You can check it. That is the entire design."),
    (6, "Anything it wants to write down waits for a human to approve."),
    (7, "It does not make the decision. It removes the search."),
    (8, "That is CareAssist."),
]


# --------------------------------------------------------------------------- #
# Budget — Stage 21. Iteration count is the cost driver, not shot count.
# --------------------------------------------------------------------------- #
COST = {
    "image_per_gen_usd": 0.04,
    "video_per_second_usd": 0.50,
    "tts_per_1k_chars_usd": 0.30,
    "image_attempts_per_shot": 6,     # be honest: it is never one
    "video_attempts_per_shot": 3,
    "minutes_editing_per_shot": 12,
}


def budget() -> dict:
    n = len(SHOTS)
    seconds = sum(s.duration_s for s in SHOTS)
    chars = sum(len(line) for _, line in VOICEOVER)

    images = n * COST["image_attempts_per_shot"] * COST["image_per_gen_usd"]
    video = seconds * COST["video_attempts_per_shot"] * COST["video_per_second_usd"]
    tts = chars / 1000 * COST["tts_per_1k_chars_usd"]
    hours = n * COST["minutes_editing_per_shot"] / 60

    return {"shots": n, "runtime_s": seconds, "images_usd": round(images, 2),
            "video_usd": round(video, 2), "voice_usd": round(tts, 2),
            "total_usd": round(images + video + tts, 2),
            "editing_hours": round(hours, 1)}


def main() -> None:
    if "--budget" in sys.argv:
        b = budget()
        print(f"\n  {b['shots']} shots · {b['runtime_s']}s runtime\n")
        print(f"  stills      ${b['images_usd']:>7.2f}")
        print(f"  video       ${b['video_usd']:>7.2f}   <- the whole budget is here")
        print(f"  voice       ${b['voice_usd']:>7.2f}")
        print(f"  ─────────────────────")
        print(f"  total       ${b['total_usd']:>7.2f}   + ~{b['editing_hours']}h editing\n")
        print("  Lock the style and the character sheets BEFORE generating video.")
        print("  Re-rolling a 5-second clip costs 60x re-rolling the still.\n")
        return

    print(f"\nSTYLE\n  {STYLE}\n\nNEGATIVE\n  {NEGATIVE}\n\nSEED\n  {SEED}\n")
    for shot in SHOTS:
        vo = dict(VOICEOVER).get(shot.n, "")
        print(f"── Shot {shot.n} · {shot.beat} · {shot.duration_s}s")
        print(f"   VO     {vo}")
        print(f"   IMAGE  {shot.image_prompt()}")
        print(f"   VIDEO  {shot.video_prompt()}\n")


if __name__ == "__main__":
    main()
