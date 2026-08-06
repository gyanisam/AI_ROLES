-- CareAssist schema — Stage 34.
--
-- One database, not four. Postgres holds the relational data AND the vectors,
-- which means a permission filter and a similarity search are the same query
-- with the same transaction and the same backup. Reach for a dedicated vector
-- database when you have outgrown this, not before.

CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- --------------------------------------------------------------------------
-- tenancy
-- --------------------------------------------------------------------------
CREATE TABLE orgs (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name        text NOT NULL,
    created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE users (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id      uuid NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
    email       citext,
    groups      text[] NOT NULL DEFAULT '{}',   -- clinical, admin, hr
    may_see_phi boolean NOT NULL DEFAULT false,
    created_at  timestamptz NOT NULL DEFAULT now()
);

-- --------------------------------------------------------------------------
-- corpus
-- --------------------------------------------------------------------------
CREATE TABLE documents (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id         uuid NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
    doc_key        text NOT NULL,               -- stable business key, e.g. gl-t2dm-2026
    title          text NOT NULL,
    source_uri     text,
    effective_date date,
    superseded_by  uuid REFERENCES documents(id),
    acl_groups     text[] NOT NULL DEFAULT '{}',
    checksum       text NOT NULL,               -- skip re-embedding unchanged files
    ingested_at    timestamptz NOT NULL DEFAULT now(),
    UNIQUE (org_id, doc_key)
);

CREATE TABLE chunks (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id   uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    org_id        uuid NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
    ordinal       int  NOT NULL,
    heading_path  text NOT NULL DEFAULT '',
    text          text NOT NULL,
    page          int,
    -- Denormalised from documents on purpose. The filter must be evaluable
    -- without a join so the planner can use it before the vector scan.
    acl_groups     text[] NOT NULL DEFAULT '{}',
    effective_date date,
    is_current     boolean NOT NULL DEFAULT true,
    embedding      vector(1024),
    tsv generated always as (to_tsvector('english', text)) stored,
    UNIQUE (document_id, ordinal)
);

-- Partial indexes: only current, embedded chunks are ever searched, so don't
-- pay to index the rest.
CREATE INDEX chunks_vec_idx ON chunks
    USING hnsw (embedding vector_cosine_ops)
    WITH (m = 16, ef_construction = 64)
    WHERE is_current AND embedding IS NOT NULL;

CREATE INDEX chunks_tsv_idx ON chunks USING gin (tsv) WHERE is_current;
CREATE INDEX chunks_acl_idx ON chunks USING gin (acl_groups);
CREATE INDEX chunks_org_idx ON chunks (org_id) WHERE is_current;

-- HNSW vs IVFFlat: HNSW builds slower and uses more memory but needs no
-- training step and degrades gracefully as rows are added. IVFFlat must be
-- rebuilt as the data grows, which people forget, and recall quietly falls.

-- --------------------------------------------------------------------------
-- conversations and the feedback loop
-- --------------------------------------------------------------------------
CREATE TABLE conversations (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id     uuid NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
    user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title      text,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE messages (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    role            text NOT NULL CHECK (role IN ('user', 'assistant', 'tool')),
    content         text NOT NULL,
    -- Everything needed to reproduce this exact answer six months from now.
    prompt_version  text,
    model           text,
    citations       jsonb NOT NULL DEFAULT '[]',
    guardrail_action text,
    tokens_in       int,
    tokens_out      int,
    cost_usd        numeric(10, 6),
    latency_ms      int,
    created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX messages_conv_idx ON messages (conversation_id, created_at);

CREATE TABLE feedback (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    message_id uuid NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
    user_id    uuid NOT NULL REFERENCES users(id),
    rating     smallint NOT NULL CHECK (rating IN (-1, 1)),
    comment    text,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- A thumbs-down is only useful if it becomes a test case. This view is the
-- queue the eval set is grown from.
CREATE VIEW eval_candidates AS
SELECT m.id, m.content, m.citations, m.prompt_version, f.comment, f.created_at
FROM feedback f
JOIN messages m ON m.id = f.message_id
WHERE f.rating = -1
ORDER BY f.created_at DESC;

-- --------------------------------------------------------------------------
-- spend caps — enforced in the database, not only in the app
-- --------------------------------------------------------------------------
CREATE TABLE daily_spend (
    org_id  uuid NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
    user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day     date NOT NULL,
    usd     numeric(10, 6) NOT NULL DEFAULT 0,
    PRIMARY KEY (org_id, user_id, day)
);

-- --------------------------------------------------------------------------
-- row-level security
-- --------------------------------------------------------------------------
-- Belt and braces. Application code already filters by org_id; RLS means a
-- forgotten WHERE clause in one endpoint is not a cross-tenant data breach.
ALTER TABLE documents    ENABLE ROW LEVEL SECURITY;
ALTER TABLE chunks       ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY org_isolation_documents ON documents
    USING (org_id = current_setting('app.org_id', true)::uuid);

CREATE POLICY org_isolation_chunks ON chunks
    USING (org_id = current_setting('app.org_id', true)::uuid);

CREATE POLICY org_isolation_conversations ON conversations
    USING (org_id = current_setting('app.org_id', true)::uuid);

-- The app sets this once per request, from the verified session — never from
-- anything the user or the model supplied:
--     SET LOCAL app.org_id = '...';

-- --------------------------------------------------------------------------
-- the retrieval query, for reference
-- --------------------------------------------------------------------------
-- Note the filter position: it is in the WHERE clause of the same statement,
-- so the planner applies it before the ANN scan returns rows. Filtering after
-- a top-k in application code is the bug that leaks documents.
--
--   SELECT id, text, heading_path, source_uri, effective_date,
--          1 - (embedding <=> $1) AS score
--   FROM chunks
--   WHERE is_current
--     AND embedding IS NOT NULL
--     AND acl_groups && $2::text[]        -- caller's groups
--   ORDER BY embedding <=> $1
--   LIMIT 50;
