-- Enable RLS
alter table public.projects enable row level security;

-- Grant privileges
grant select, insert, update, delete on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.projects to service_role;

-- Create policy to allow all users to read projects
create policy "Enable read access for all users" on public.projects
  for select using (true);

-- Create policy to allow all users to insert projects
create policy "Enable insert access for all users" on public.projects
  for insert with check (true);

-- Create policy to allow all users to update projects
create policy "Enable update access for all users" on public.projects
  for update using (true);

-- Create policy to allow all users to delete projects
create policy "Enable delete access for all users" on public.projects
  for delete using (true);
