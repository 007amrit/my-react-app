alter table public.skills enable row level security;

drop policy if exists "Tutorial: anyone can use skills" on public.skills;

create policy "Tutorial: anyone can use skills"
  on public.skills for all
  to anon, authenticated
  using (true)
  with check (true);