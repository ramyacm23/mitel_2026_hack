-- Let signed-in admins see participant submissions in the admin portal.
-- Participant access continues to be governed by the existing policies.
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

drop policy if exists "Admins can view all submissions" on public.submissions;

create policy "Admins can view all submissions"
on public.submissions
for select
to authenticated
using ((select private.is_admin()));
