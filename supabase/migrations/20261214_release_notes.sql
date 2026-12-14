-- LEXIQUE release notes: automatic drafts + administrator-reviewed publication.
create table if not exists public.release_notes (
  id uuid primary key default gen_random_uuid(),
  commit_sha text not null unique,
  commit_url text,
  commit_message text not null default '',
  version text not null default 'Unreleased',
  title text not null default '',
  summary text not null default '',
  details jsonb not null default '[]'::jsonb,
  change_type text not null default 'improvement'
    check (change_type in ('feature','fix','improvement','content','maintenance')),
  status text not null default 'pending'
    check (status in ('pending','published','withdrawn')),
  author_login text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  reviewed_by text,
  reviewed_at timestamptz
);
create index if not exists release_notes_status_published_idx
  on public.release_notes(status, published_at desc);
alter table public.release_notes enable row level security;
drop policy if exists "Anyone can read published release notes" on public.release_notes;
create policy "Anyone can read published release notes"
  on public.release_notes for select
  using (status = 'published');
drop policy if exists "LEXIQUE admin can read all release notes" on public.release_notes;
create policy "LEXIQUE admin can read all release notes"
  on public.release_notes for select to authenticated
  using (lower(coalesce(auth.jwt()->>'email','')) = 'lorrainesufr@outlook.com');
drop policy if exists "LEXIQUE admin can update release notes" on public.release_notes;
create policy "LEXIQUE admin can update release notes"
  on public.release_notes for update to authenticated
  using (lower(coalesce(auth.jwt()->>'email','')) = 'lorrainesufr@outlook.com')
  with check (lower(coalesce(auth.jwt()->>'email','')) = 'lorrainesufr@outlook.com');
drop policy if exists "LEXIQUE admin can delete release notes" on public.release_notes;
create policy "LEXIQUE admin can delete release notes"
  on public.release_notes for delete to authenticated
  using (lower(coalesce(auth.jwt()->>'email','')) = 'lorrainesufr@outlook.com');
create or replace function public.set_release_notes_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;
drop trigger if exists release_notes_updated_at on public.release_notes;
create trigger release_notes_updated_at before update on public.release_notes
for each row execute function public.set_release_notes_updated_at();
