-- LEXIQUE: least-privilege ACLs for exposed public-schema objects.
--
-- Review-only migration draft. Do not apply to production until the PR is
-- reviewed and the regression checklist in docs/ACL-REMEDIATION-REVIEW.md passes.
--
-- This migration changes GRANT/REVOKE state only. It does not alter table
-- structure, data, RLS enablement, or existing RLS policy definitions.
-- service_role grants are intentionally preserved.

begin;

-- 1. Remove broad client-role privileges from existing public tables.
revoke all privileges on all tables in schema public from anon, authenticated;

-- 2. Personal learner data: authenticated users receive only the DML needed
-- by the frontend. Existing RLS policies continue to enforce row ownership.
grant select, insert, update, delete
  on table public.vocabulary,
            public.user_progress,
            public.user_settings,
            public.vocabulary_category_links,
            public.vocabulary_review_state
  to authenticated;

-- 3. Shared catalogue and published content are publicly readable.
grant select
  on table public.vocabulary_categories,
            public.daily_words,
            public.daily_readings,
            public.exam_collections,
            public.exam_collection_words,
            public.release_notes
  to anon, authenticated;

-- 4. Editorial write operations remain authenticated-only at the SQL
-- privilege layer; the existing admin-only RLS policies remain authoritative.
grant insert, update, delete
  on table public.daily_readings,
            public.exam_collections,
            public.exam_collection_words
  to authenticated;

-- release_notes currently has admin UPDATE/DELETE policies and no INSERT
-- policy; grant only the operations used by the current admin UI.
grant update, delete on table public.release_notes to authenticated;

-- 5. Browser clients do not need direct sequence access. Category IDs are
-- seeded by migrations; AI access-attempt IDs are written server-side.
revoke all privileges on all sequences in schema public from anon, authenticated;

-- 6. Trigger functions are invoked by their attached triggers. Client roles
-- do not need direct EXECUTE privileges on these functions.
revoke execute on function public.refresh_exam_collection_word_count()
  from public, anon, authenticated;
revoke execute on function public.set_daily_reading_updated_at()
  from public, anon, authenticated;
revoke execute on function public.set_exam_collection_updated_at()
  from public, anon, authenticated;
revoke execute on function public.set_release_notes_updated_at()
  from public, anon, authenticated;

-- Preserve the existing server-only boundary for the SECURITY DEFINER rate
-- limit function. This is intentionally not granted to client roles.
revoke execute on function public.lexique_ai_consume_rate_limit(text, integer, integer)
  from public, anon, authenticated;

-- 7. Fix future-object defaults in public for both observed object creators.
-- Other schemas (auth, storage, graphql, extensions, realtime) are untouched.
alter default privileges for role postgres in schema public
  revoke all privileges on tables from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all privileges on sequences from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke execute on functions from public, anon, authenticated;

alter default privileges for role supabase_admin in schema public
  revoke all privileges on tables from anon, authenticated;
alter default privileges for role supabase_admin in schema public
  revoke all privileges on sequences from anon, authenticated;
alter default privileges for role supabase_admin in schema public
  revoke execute on functions from public, anon, authenticated;

commit;
