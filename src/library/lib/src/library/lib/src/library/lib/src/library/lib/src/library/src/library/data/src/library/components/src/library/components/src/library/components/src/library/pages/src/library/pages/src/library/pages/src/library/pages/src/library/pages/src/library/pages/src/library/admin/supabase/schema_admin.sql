-- ARCA Library: ADMIN setup for Supabase
-- Run this AFTER schema.sql. Supabase dashboard -> SQL Editor -> New query -> paste all -> Run.
--
-- What it does: lets signed-in ADMINS (and nobody else) read submissions and
-- add / edit / delete authors and works. Visitors stay limited exactly as before.

-- ---------- Who is an admin ----------
create table if not exists public.admins (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);

-- Locked: no policies at all, so nobody can read or edit this list through the website.
alter table public.admins enable row level security;

-- Safe yes/no check used by the rules below (and by the admin page).
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- Admin rules ----------
drop policy if exists "admin manage authors" on public.authors;
create policy "admin manage authors" on public.authors
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin manage works" on public.works;
create policy "admin manage works" on public.works
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin read submissions" on public.submissions;
create policy "admin read submissions" on public.submissions
  for select to authenticated using (public.is_admin());

drop policy if exists "admin update submissions" on public.submissions;
create policy "admin update submissions" on public.submissions
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin delete submissions" on public.submissions;
create policy "admin delete submissions" on public.submissions
  for delete to authenticated using (public.is_admin());

-- ---------- Make YOURSELF the first admin ----------
-- 1) Supabase dashboard -> Authentication -> Users -> Add user -> Create new user
--    (type your email and a strong password, tick "Auto Confirm User").
-- 2) Replace the email below with the SAME email, then run just this line:
--
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
