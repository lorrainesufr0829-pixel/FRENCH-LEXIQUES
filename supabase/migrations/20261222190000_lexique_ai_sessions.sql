-- Server-managed LEXIQUE AI sessions.
-- No browser role can read or mutate these records; the Edge Function uses service_role only.
create table if not exists public.lexique_ai_sessions (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  auth_session_id uuid not null,
  token_hash text not null unique,
  token_version bigint not null,
  expires_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  constraint lexique_ai_sessions_expiry_check check (expires_at > created_at)
);

alter table public.lexique_ai_sessions enable row level security;
revoke all on table public.lexique_ai_sessions from public, anon, authenticated;
grant all on table public.lexique_ai_sessions to service_role;

create index if not exists lexique_ai_sessions_user_expiry_idx
  on public.lexique_ai_sessions (user_id, expires_at desc);
create index if not exists lexique_ai_sessions_auth_session_idx
  on public.lexique_ai_sessions (auth_session_id, user_id);
create index if not exists lexique_ai_sessions_expiry_idx
  on public.lexique_ai_sessions (expires_at)
  where revoked_at is null;

-- A user JWT remains cryptographically valid until expiry after client-side sign-out.
-- This server-only check confirms that its Supabase Auth session still exists.
create or replace function public.lexique_ai_auth_session_exists(
  p_session_id uuid,
  p_user_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, auth
as $$
  select exists (
    select 1
    from auth.sessions s
    where s.id = p_session_id
      and s.user_id = p_user_id
  );
$$;

revoke all on function public.lexique_ai_auth_session_exists(uuid, uuid) from public, anon, authenticated;
grant execute on function public.lexique_ai_auth_session_exists(uuid, uuid) to service_role;
