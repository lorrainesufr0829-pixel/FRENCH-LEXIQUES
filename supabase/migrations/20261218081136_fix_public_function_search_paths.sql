-- Fix mutable search_path warnings on public trigger functions.
-- Keep these SECURITY INVOKER functions on a deterministic, trusted path.
alter function public.refresh_exam_collection_word_count()
  set search_path = pg_catalog, public;

alter function public.set_daily_reading_updated_at()
  set search_path = pg_catalog, public;

alter function public.set_exam_collection_updated_at()
  set search_path = pg_catalog, public;

alter function public.set_release_notes_updated_at()
  set search_path = pg_catalog, public;
