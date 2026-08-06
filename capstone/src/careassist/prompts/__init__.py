"""Versioned prompt templates. Import the registry, never the raw files."""
from . import registry  # noqa: F401

__all__ = ["registry"]
