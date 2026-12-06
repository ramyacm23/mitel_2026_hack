-- Allow participants to read their own published scores and admins to read all scores.
create schema if not exists private;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles as admin_profile
    where admin_profile.id = (select auth.uid())
      and admin_profile.role = 'admin'
  );
$$;

revoke all on function private.is_admin() from public, anon, authenticated;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

drop policy if exists "Users can view published marks" on public.marks;

create policy "Users can view published marks"
on public.marks
for select
to authenticated
using (
  (user_id = (select auth.uid()) and published = true)
  or (select private.is_admin())
);
