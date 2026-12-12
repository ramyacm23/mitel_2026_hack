-- Let a participant clear their own problem choice and release its capacity slot.
create or replace function public.clear_problem_statement_choice()
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_problem_id text;
  v_domain_id text;
  v_deleted_problem_id text;
begin
  if v_user_id is null then
    raise exception 'Sign in before clearing a problem statement choice.';
  end if;

  if not exists (
    select 1 from public.profiles
    where id = v_user_id and role = 'student'
  ) then
    raise exception 'Only participant accounts can clear a problem statement choice.';
  end if;

  select assignment.problem_id, publication.domain_id
  into v_problem_id, v_domain_id
  from public.problem_assignments as assignment
  join public.problem_publications as publication using (problem_id)
  where assignment.user_id = v_user_id;

  if v_problem_id is null then
    return false;
  end if;

  -- Serialize with other choices in this domain so a freed slot is counted safely.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(v_domain_id));

  delete from public.problem_assignments
  where user_id = v_user_id and problem_id = v_problem_id
  returning problem_id into v_deleted_problem_id;

  if v_deleted_problem_id is null then
    return false;
  end if;

  -- Keep the presentation itself, but remove its now-invalid problem association.
  update public.submissions
  set problem_id = null,
      assigned_problem_id = null
  where user_id = v_user_id;

  return true;
end;
$$;

revoke all on function public.clear_problem_statement_choice() from public, anon;
grant execute on function public.clear_problem_statement_choice() to authenticated;
