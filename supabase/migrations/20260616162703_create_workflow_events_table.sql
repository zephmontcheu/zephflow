create table public.workflow_events (
  id uuid default gen_random_uuid() primary key,
  agent_name text not null,
  action text not null,
  icon text not null,
  icon_color text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.workflow_events enable row level security;

-- Create policy to allow all users to read workflow events
create policy "Enable read access for all users" on public.workflow_events
  for select using (true);

-- Create policy to allow all users to insert workflow events
create policy "Enable insert access for all users" on public.workflow_events
  for insert with check (true);

-- Insert dummy data for live stream
insert into public.workflow_events (agent_name, action, icon, icon_color) values
  ('Architect', 'generated system schema', 'architecture', 'electric-aura-start'),
  ('Coder', 'pushed 4 commits', 'code', 'emerald-pulse-start'),
  ('Tester', 'identified 2 minor issues', 'bug_report', 'sunset-vibe-start');

-- Create a function to notify on insert
create or replace function public.handle_new_workflow_event()
returns trigger as $$
begin
  perform pg_notify('workflow_events', row_to_json(new)::text);
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to notify on insert
create trigger on_workflow_event_created
  after insert on public.workflow_events
  for each row execute procedure public.handle_new_workflow_event();
