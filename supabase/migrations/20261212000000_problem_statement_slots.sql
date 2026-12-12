-- Problem statement publication and participant capacity tracking.
-- Preserve the existing admin judging override alongside participant slot choices.
alter table public.submissions
  add column if not exists assigned_problem_id text;

grant update (assigned_problem_id) on public.submissions to authenticated;

drop policy if exists "Admins can update assigned problem overrides" on public.submissions;
create policy "Admins can update assigned problem overrides"
on public.submissions
for update
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create table if not exists public.problem_publications (
  problem_id text primary key,
  domain_id text not null,
  category text not null check (category in ('hardware', 'software')),
  publish_after timestamptz not null,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.problem_assignments (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  problem_id text not null references public.problem_publications(problem_id),
  selected_at timestamptz not null default now()
);

insert into public.problem_publications (problem_id, domain_id, category, publish_after)
values
  ('hospital-operations-hardware', 'hospital-operations', 'hardware', '2026-12-12 18:30:00+00'),
  ('hospital-operations-software-1', 'hospital-operations', 'software', '2026-12-13 18:30:00+00'),
  ('hospital-operations-software-2', 'hospital-operations', 'software', '2026-12-13 18:30:00+00'),
  ('patient-care-hardware', 'patient-care', 'hardware', '2026-12-12 18:30:00+00'),
  ('patient-care-software-1', 'patient-care', 'software', '2026-12-13 18:30:00+00'),
  ('patient-care-software-2', 'patient-care', 'software', '2026-12-13 18:30:00+00'),
  ('diagnostics-monitoring-hardware', 'diagnostics-monitoring', 'hardware', '2026-12-12 18:30:00+00'),
  ('diagnostics-monitoring-software-1', 'diagnostics-monitoring', 'software', '2026-12-13 18:30:00+00'),
  ('diagnostics-monitoring-software-2', 'diagnostics-monitoring', 'software', '2026-12-13 18:30:00+00'),
  ('public-health-hardware', 'public-health', 'hardware', '2026-12-12 18:30:00+00'),
  ('public-health-software-1', 'public-health', 'software', '2026-12-13 18:30:00+00'),
  ('public-health-software-2', 'public-health', 'software', '2026-12-13 18:30:00+00'),
  ('medication-safety-hardware', 'medication-safety', 'hardware', '2026-12-12 18:30:00+00'),
  ('medication-safety-software-1', 'medication-safety', 'software', '2026-12-13 18:30:00+00'),
  ('medication-safety-software-2', 'medication-safety', 'software', '2026-12-13 18:30:00+00')
on conflict (problem_id) do update
set domain_id = excluded.domain_id,
    category = excluded.category,
    publish_after = excluded.publish_after;

alter table public.problem_publications enable row level security;
alter table public.problem_assignments enable row level security;
grant select on public.problem_publications to authenticated;
grant update on public.problem_publications to authenticated;
grant select on public.problem_assignments to authenticated;

drop policy if exists "Participants can view published problem statements" on public.problem_publications;
create policy "Participants can view published problem statements"
on public.problem_publications
for select
to authenticated
using (published_at is not null or (select private.is_admin()));

drop policy if exists "Admins can publish problem statements" on public.problem_publications;
create policy "Admins can publish problem statements"
on public.problem_publications
for update
to authenticated
using ((select private.is_admin()))
with check (
  (select private.is_admin())
  and (published_at is null or publish_after <= now())
);

drop policy if exists "Participants and admins can view problem assignments" on public.problem_assignments;
create policy "Participants and admins can view problem assignments"
on public.problem_assignments
for select
to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

create or replace function public.choose_problem_statement(p_problem_id text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_domain_id text;
  v_category text;
  v_current_problem_id text;
  v_domain_count integer;
  v_category_count integer;
  v_category_limit integer;
begin
  if v_user_id is null then
    raise exception 'Sign in before choosing a problem statement.';
  end if;

  if not exists (
    select 1 from public.profiles
    where id = v_user_id and role = 'student'
  ) then
    raise exception 'Only participant accounts can choose a problem statement.';
  end if;

  select domain_id, category
  into v_domain_id, v_category
  from public.problem_publications
  where problem_id = p_problem_id
    and published_at is not null
    and publish_after <= now();

  if v_domain_id is null then
    raise exception 'This problem statement has not been published.';
  end if;

  -- Serialise choices within a domain so simultaneous requests cannot oversubscribe it.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(v_domain_id));

  select problem_id into v_current_problem_id
  from public.problem_assignments
  where user_id = v_user_id;

  if v_current_problem_id = p_problem_id then
    return p_problem_id;
  end if;

  select count(*)::integer into v_domain_count
  from public.problem_assignments as assignment
  join public.problem_publications as publication using (problem_id)
  where publication.domain_id = v_domain_id
    and assignment.user_id <> v_user_id;

  if v_domain_count >= 10 then
    raise exception 'This domain has reached its limit of 10 participants.';
  end if;

  v_category_limit := case when v_category = 'hardware' then 3 else 7 end;
  select count(*)::integer into v_category_count
  from public.problem_assignments as assignment
  join public.problem_publications as publication using (problem_id)
  where publication.domain_id = v_domain_id
    and publication.category = v_category
    and assignment.user_id <> v_user_id;

  if v_category_count >= v_category_limit then
    raise exception 'All % slots for the % problem statements in this domain are full.', v_category_limit, v_category;
  end if;

  insert into public.problem_assignments (user_id, problem_id, selected_at)
  values (v_user_id, p_problem_id, now())
  on conflict (user_id) do update
    set problem_id = excluded.problem_id,
        selected_at = excluded.selected_at;

  return p_problem_id;
end;
$$;

create or replace function public.get_problem_capacities()
returns table (problem_id text, domain_id text, selected_count bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select publication.problem_id,
         publication.domain_id,
         count(assignment.user_id) as selected_count
  from public.problem_publications as publication
  left join public.problem_assignments as assignment using (problem_id)
  group by publication.problem_id, publication.domain_id;
$$;

revoke all on function public.choose_problem_statement(text) from public, anon;
grant execute on function public.choose_problem_statement(text) to authenticated;
revoke all on function public.get_problem_capacities() from public, anon;
grant execute on function public.get_problem_capacities() to authenticated;
