-- LEXIQUE: administrator-only permanent deletion for unused exam vocabulary books.
-- Existing learner links, review history, and version lineage are never cascaded away.
-- Apply this migration to Supabase only after reviewing the corresponding UI change.

begin;

create or replace function public.admin_delete_exam_collection(p_collection_id uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
    v_collection_id uuid;
    v_member_count bigint;
    v_review_count bigint;
    v_child_version_count bigint;
begin
    if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'lorrainesufr@outlook.com' then
        raise exception 'Administrator access required.'
            using errcode = '42501';
    end if;

    -- Serialize deletion against new learner links and new versions referencing this book.
    select c.id
      into v_collection_id
      from public.exam_collections c
     where c.id = p_collection_id
     for update;

    if not found then
        raise exception 'Vocabulary book not found.'
            using errcode = 'P0002';
    end if;

    select count(*)::bigint
      into v_member_count
      from public.user_exam_collections u
     where u.collection_id = v_collection_id;

    select count(*)::bigint
      into v_review_count
      from public.exam_collection_review_state r
     where r.collection_id = v_collection_id;

    select count(*)::bigint
      into v_child_version_count
      from public.exam_collections child
     where child.supersedes_collection_id = v_collection_id;

    if v_member_count > 0 then
        raise exception 'Permanent deletion blocked: % learner account(s) are linked to this book. Unpublish it instead; existing learners keep access.',
            v_member_count
            using errcode = '55000';
    end if;

    if v_review_count > 0 then
        raise exception 'Permanent deletion blocked: % review record(s) exist for this book. Learning history is protected. Unpublish it instead.',
            v_review_count
            using errcode = '55000';
    end if;

    if v_child_version_count > 0 then
        raise exception 'Permanent deletion blocked: % newer version(s) reference this book. Preserve the version history and unpublish it instead.',
            v_child_version_count
            using errcode = '55000';
    end if;

    -- exam_collection_words is configured with ON DELETE CASCADE.
    -- Learner links and review-state foreign keys are RESTRICT as a second safety layer.
    delete from public.exam_collections
     where id = v_collection_id;
end;
$function$;

revoke all on function public.admin_delete_exam_collection(uuid) from public, anon;
grant execute on function public.admin_delete_exam_collection(uuid) to authenticated;

commit;
