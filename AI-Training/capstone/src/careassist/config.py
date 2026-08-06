"""Configuration. Everything has a safe default so the project runs unconfigured."""
from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

try:                                    # optional dependency
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:                     # running with the core deps only
    pass

ROOT = Path(__file__).resolve().parents[2]


def _f(name: str, default: float) -> float:
    try:
        return float(os.environ.get(name, default))
    except ValueError:
        return default


@dataclass(frozen=True)
class Settings:
    api_key: str | None = os.environ.get("ANTHROPIC_API_KEY") or None
    model_cheap: str = os.environ.get("CAREASSIST_MODEL_CHEAP", "claude-haiku-4-5")
    model_strong: str = os.environ.get("CAREASSIST_MODEL_STRONG", "claude-sonnet-4-5")

    # Hard limits. These are not suggestions — see Stages 1, 27 and 36.
    max_usd_per_run: float = _f("CAREASSIST_MAX_USD_PER_RUN", 0.50)
    max_agent_steps: int = int(os.environ.get("CAREASSIST_MAX_AGENT_STEPS", 8))
    daily_cap_usd: float = _f("CAREASSIST_DAILY_CAP_USD", 5.00)

    prompt_version: str = os.environ.get("CAREASSIST_PROMPT_VERSION", "v1")

    @property
    def offline(self) -> bool:
        """No key means the deterministic fake provider, not a crash."""
        return self.api_key is None


settings = Settings()
