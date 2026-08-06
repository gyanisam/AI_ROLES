# Multi-stage: dependencies are installed once and cached, so a source change
# rebuilds in seconds rather than reinstalling the world.
FROM python:3.12-slim AS deps
WORKDIR /app
COPY pyproject.toml ./
COPY src/careassist/__init__.py src/careassist/__init__.py
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -e ".[live]"

FROM python:3.12-slim AS runtime
# Don't run as root. Cheap, and the first thing a security review looks for.
RUN useradd --create-home --uid 10001 app
WORKDIR /app

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1

COPY --from=deps /usr/local/lib/python3.12/site-packages /usr/local/lib/python3.12/site-packages
COPY --from=deps /usr/local/bin /usr/local/bin
COPY --chown=app:app . .

USER app

# Fails fast if the package or its prompt files didn't make it into the image —
# a broken import at 3am is much cheaper to find here.
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD python -c "from careassist.prompts import registry; registry.load('rag_answer')" || exit 1

CMD ["python", "-m", "careassist.cli", "demo"]
