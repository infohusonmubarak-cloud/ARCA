-- ARCA Library: Supabase database setup
-- Run this ONCE: Supabase dashboard -> SQL Editor -> New query -> paste all -> Run.
--
-- Safety model:
--   * The public can READ only published works and authors.
--   * The public can ONLY ADD rows to "submissions" (they can never read them, so emails stay private).
--   * Only you (signed in to the Supabase dashboard) can approve, edit or delete anything.

-- ---------- Tables ----------

create table if not exists public.authors (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null check (slug ~ '^[a-z0-9-]+$'),
  name        text not null,
  bio         text not null default '',
  photo_url   text not null default '',
  created_at  timestamptz not null default now()
);

create table if not exists public.works (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null check (slug ~ '^[a-z0-9-]+$'),
  category      text not null check (category in ('poetry','article','biography','folk','resource')),
  subcategory   text not null default '',   -- folk: songs|proverbs|stories|traditions   resource: pdf|video|link
  language      text not null default 'english' check (language in ('rohingya','english','arabic')),
  dir           text not null default 'ltr' check (dir in ('ltr','rtl')),
  script        text not null default 'latin' check (script in ('latin','hanifi','arabic')),
  title         text not null,
  author_slug   text not null default '',
  excerpt       text not null default '',
  body          text not null default '',
  tags          text[] not null default '{}',
  url           text not null default '',
  status        text not null default 'draft' check (status in ('draft','published')),
  published_at  timestamptz not null default now(),
  created_at    timestamptz not null default now()
);

create table if not exists public.submissions (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name)  between 2 and 120),
  email       text not null check (char_length(email) between 5 and 200),
  type        text not null check (type in ('poem','article','folk','biography','other')),
  language    text not null default 'rohingya' check (char_length(language) <= 20),
  title       text not null check (char_length(title) between 2 and 200),
  body        text not null default '' check (char_length(body) <= 20000),
  link        text not null default '' check (char_length(link) <= 500),
  consent     boolean not null check (consent = true),
  status      text not null default 'new' check (status in ('new','reviewed','approved','rejected')),
  created_at  timestamptz not null default now()
);

create index if not exists works_status_idx on public.works (status, published_at desc);

-- ---------- Row Level Security (the lock on the doors) ----------

alter table public.authors     enable row level security;
alter table public.works       enable row level security;
alter table public.submissions enable row level security;

-- Anyone may read authors
drop policy if exists "public read authors" on public.authors;
create policy "public read authors" on public.authors for select using (true);

-- Anyone may read PUBLISHED works only
drop policy if exists "public read published works" on public.works;
create policy "public read published works" on public.works for select using (status = 'published');

-- Anyone may ADD a submission, but cannot read, change or delete any
drop policy if exists "public can submit" on public.submissions;
create policy "public can submit" on public.submissions for insert to anon, authenticated
  with check (consent = true and status = 'new');

-- No select/update/delete policies exist for the public, so those are blocked.
-- You, in the Supabase dashboard, bypass these rules automatically.

-- ---------- Optional: starter author so the site has something to show ----------
-- insert into public.authors (slug, name, bio) values ('arca-team', 'ARCA Team', 'Writers and volunteers of the Arakan Rohingya Cultural Association.');
