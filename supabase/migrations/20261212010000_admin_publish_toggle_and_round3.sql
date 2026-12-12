-- Replace the date-gated publication schedule with an admin-only enable toggle.
drop policy if exists "Admins can publish problem statements" on public.problem_publications;
alter table public.problem_publications drop column if exists publish_after;

create table if not exists public.problem_category_controls (
  category text primary key check (category in ('hardware', 'software')),
  enabled boolean not null default false,
  updated_at timestamptz not null default now()
);

insert into public.problem_category_controls (category, enabled)
values ('hardware', false), ('software', false)
on conflict (category) do nothing;

alter table public.problem_category_controls enable row level security;
grant select, update on public.problem_category_controls to authenticated;

drop policy if exists "Admins can view problem category controls" on public.problem_category_controls;
create policy "Admins can view problem category controls"
on public.problem_category_controls
for select
to authenticated
using ((select private.is_admin()));

drop policy if exists "Admins can change problem category controls" on public.problem_category_controls;
create policy "Admins can change problem category controls"
on public.problem_category_controls
for update
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "Admins can publish problem statements"
on public.problem_publications
for update
to authenticated
using ((select private.is_admin()))
with check (
  (select private.is_admin())
  and exists (
    select 1
    from public.problem_category_controls as controls
    where controls.category = problem_publications.category
      and controls.enabled = true
  )
);

-- Recreate selection without the previous publish_after date check. A statement
-- can be chosen only after an admin has published it.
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
    and published_at is not null;

  if v_domain_id is null then
    raise exception 'This problem statement has not been published.';
  end if;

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

alter table public.marks
  add column if not exists round3 numeric;
