import pytest

from careassist.config import settings
import careassist.llm as m
from careassist.llm import BudgetExceeded, Usage, ask, cache_key, reset_usage


def setup_function():
    reset_usage()


def test_runs_offline_without_a_key():
    """The adoption gate from Stage 5: clone it, run it, no credentials."""
    assert ask("hello", step="t") 


def test_cache_key_includes_the_prompt_version():
    """Omit the version and a prompt change silently serves stale answers —
    the nastiest kind of bug, because nothing errors."""
    a = cache_key("p", model="m", temperature=0.0, system=None)
    object.__setattr__(settings, "prompt_version", "v2")
    try:
        b = cache_key("p", model="m", temperature=0.0, system=None)
    finally:
        object.__setattr__(settings, "prompt_version", "v1")
    assert a != b


def test_second_identical_call_hits_the_cache():
    ask("same prompt", step="t")
    calls = m.usage.calls
    ask("same prompt", step="t")
    # reset_usage() rebinds the module global, so read it through the module —
    # a `from ... import usage` binding would go stale.
    assert m.usage.calls == calls and m.usage.cache_hits == 1


def test_cost_is_attributed_per_step():
    u = Usage()
    u.record("retrieve", "claude-haiku-4-5", 1_000_000, 0)
    u.record("generate", "claude-sonnet-4-5", 1_000_000, 0)
    assert u.by_step["retrieve"] == pytest.approx(1.00)
    assert u.by_step["generate"] == pytest.approx(3.00)
    assert u.usd == pytest.approx(4.00)


def test_budget_cap_raises_instead_of_overspending():
    u = Usage()
    u.record("x", "claude-sonnet-4-5", 1_000_000, 0)
    m.usage = u
    try:
        with pytest.raises(BudgetExceeded):
            ask("anything", step="t", budget_usd=0.10)
    finally:
        reset_usage()
