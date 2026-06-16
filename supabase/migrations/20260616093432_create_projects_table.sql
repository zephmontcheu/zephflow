CREATE TYPE project_status AS ENUM ('Active', 'Blocked', 'Paused');

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  status project_status NOT NULL DEFAULT 'Active',
  agents_assigned TEXT[] DEFAULT '{}',
  efficiency INTEGER DEFAULT 0,
  last_modified TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Realtime needs replication setup for the table
alter publication supabase_realtime add table projects;
