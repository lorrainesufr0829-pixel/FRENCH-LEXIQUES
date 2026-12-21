-- LEXIQUE ACL remediation rollback.
--
-- Run only if the reviewed ACL migration has been applied and rollback is
-- explicitly approved. This restores the pre-remediation public-schema ACL
-- pattern observed during the 2026-12-21 audit. It intentionally does not
-- modify RLS policies, table data, object ownership, or service_role grants.
--
-- WARNING: this restores broad client privileges that the remediation is
-- intended to remove. Do not use as a routine fix for application errors.

begin;

revoke all privileges on all tables in schema public from anon, authenticated;

-- Restore the observed pre-change table ACL pattern.
grant all privileges on table public.daily_readings to anon, authenticated;
grant select, maintain on table public.daily_words to anon, authenticated;
grant all privileges on table public.exam_collection_words to anon, authenticated;
grant all privileges on table public.exam_collections to anon, authenticated;
grant all privileges on table public.release_notes to anon, authenticated;
grant all privileges on table public.user_progress to anon, authenticated;
grant all privileges on table public.user_settings to anon, authenticated;
grant all privileges on table public.vocabulary to anon, authenticated;
grant select, delete, references, trigger, maintain
  on table public.vocabulary_categories to anon, authenticated;
grant all privileges on table public.vocabulary_category_links to anon, authenticated;
grant all privileges on table public.vocabulary_review_state to anon, authenticated;

grant all privileges on all sequences in schema public to anon, authenticated;

grant execute on function public.refresh_exam_collection_word_count()
  to public, anon, authenticated;
grant execute on function public.set_daily_reading_updated_at()
  to public, anon, authenticated;
grant execute on function public.set_exam_collection_updated_at()
  to public, anon, authenticated;
grant execute on function public.set_release_notes_updated_at()
  to public, anon, authenticated;

alter default privileges for role postgres in schema public
  grant all privileges on tables to anon, authenticated;
alter default privileges for role postgres in schema public
  grant all privileges on sequences to anon, authenticated;
alter default privileges for role postgres in schema public
  grant execute on functions to public, anon, authenticated;

alter default privileges for role supabase_admin in schema public
  grant all privileges on tables to anon, authenticated;
alter default privileges for role supabase_admin in schema public
  grant all privileges on sequences to anon, authenticated;
alter default privileges for role supabase_admin in schema public
  grant execute on functions to public, anon, authenticated;

commit;
