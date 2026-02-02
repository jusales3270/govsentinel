-- 1. Create Tenants Table
CREATE TABLE IF NOT EXISTS tenants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  created_at timestamptz DEFAULT now()
);

-- 2. Enable Vector Extension
CREATE EXTENSION IF NOT EXISTS vector;

-- 3. Create Memories Table
CREATE TABLE IF NOT EXISTS project_memories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid REFERENCES tenants(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  embedding vector(1536),
  memory_type text NOT NULL CHECK (memory_type IN ('fact', 'event', 'decision', 'insight')),
  source_module text,
  importance_score float DEFAULT 0.5,
  created_at timestamptz DEFAULT now(),
  event_date timestamptz,
  metadata jsonb DEFAULT '{}'::jsonb
);

-- 4. Create Indexes
CREATE INDEX IF NOT EXISTS project_memories_tenant_id_idx ON project_memories (tenant_id);
CREATE INDEX IF NOT EXISTS project_memories_embedding_idx ON project_memories USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- 5. Create RPC Function for Semantic Search
CREATE OR REPLACE FUNCTION match_memories (
  query_embedding vector(1536),
  match_threshold float,
  match_count int,
  filter_tenant_id uuid
)
RETURNS TABLE (
  id uuid,
  content text,
  similarity float,
  memory_type text,
  source_module text,
  metadata jsonb,
  created_at timestamptz
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    project_memories.id,
    project_memories.content,
    (1 - (project_memories.embedding <=> query_embedding)) AS similarity,
    project_memories.memory_type,
    project_memories.source_module,
    project_memories.metadata,
    project_memories.created_at
  FROM project_memories
  WHERE 1 - (project_memories.embedding <=> query_embedding) > match_threshold
  AND project_memories.tenant_id = filter_tenant_id
  ORDER BY project_memories.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;
