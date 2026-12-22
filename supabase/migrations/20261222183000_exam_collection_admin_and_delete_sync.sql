-- LEXIQUE: harden personal exam collection versioning and progress synchronization.
-- This migration is additive and must be reviewed before production execution.

begin;

-- Admin-only aggregate access: the browser must not rely on RLS-filtered
-- per-user rows to decide whether a public collection already has learners.
create or replace function public.admin_exam_collection_learning_counts(p_collection_id uuid)
returns table(member_count bigint, review_count bigint)
language plpgsql
stable
security definer
set search_path = pg_catalog, public
as $function$
begin
    if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'lorrainesufr@outlook.com' then
        raise exception 'Administrator access required.'
            using errcode = '42501';
    end if;

    return query
    select
        (select count(*)::bigint
           from public.user_exam_collections u
          where u.collection_id = p_collection_id),
        (select count(*)::bigint
           from public.exam_collection_review_state r
          where r.collection_id = p_collection_id);
end;
$function$;

revoke all on function public.admin_exam_collection_learning_counts(uuid) from public, anon;
grant execute on function public.admin_exam_collection_learning_counts(uuid) to authenticated;

-- Cover both foreign keys independently. Existing composite user/word uniqueness
-- does not cover collection_id lookups or collection-word FK checks.
create index if not exists exam_collection_review_state_collection_id_idx
    on public.exam_collection_review_state(collection_id);
create index if not exists exam_collection_review_state_collection_word_id_idx
    on public.exam_collection_review_state(collection_word_id);

-- DELETE must recalculate the next Group and the most recent remaining review.
-- INSERT/UPDATE continue to use the existing synchronization function.
create or replace function public.sync_user_exam_collection_progress_after_delete()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $function$
declare
    v_group_size integer;
    v_first_unreviewed_index integer;
    v_last_studied_at timestamptz;
begin
    select u.group_size
      into v_group_size
      from public.user_exam_collections u
     where u.user_id = old.user_id
       and u.collection_id = old.collection_id;

    if not found then
        return old;
    end if;

    select
        min(ranked.zero_index) filter (
            where not exists (
                select 1
                  from public.exam_collection_review_state state
                 where state.user_id = old.user_id
                   and state.collection_id = old.collection_id
                   and state.collection_word_id = ranked.id
            )
        ),
        (select max(state.last_reviewed_at)
           from public.exam_collection_review_state state
          where state.user_id = old.user_id
            and state.collection_id = old.collection_id)
      into v_first_unreviewed_index, v_last_studied_at
      from (
          select w.id,
                 row_number() over (order by w.sort_order, w.word) - 1 as zero_index
            from public.exam_collection_words w
           where w.collection_id = old.collection_id
      ) ranked;

    update public.user_exam_collections
       set current_group = case
               when v_first_unreviewed_index is null then 0
               else floor(v_first_unreviewed_index::numeric / v_group_size)::integer + 1
           end,
           last_studied_at = v_last_studied_at,
           updated_at = now()
     where user_id = old.user_id
       and collection_id = old.collection_id;

    return old;
end;
$function$;

drop trigger if exists exam_collection_review_state_sync_progress_after_delete
    on public.exam_collection_review_state;
create trigger exam_collection_review_state_sync_progress_after_delete
after delete on public.exam_collection_review_state
for each row
execute function public.sync_user_exam_collection_progress_after_delete();

commit;
