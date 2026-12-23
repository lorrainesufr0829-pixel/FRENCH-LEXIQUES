-- Scoped exam-collection training queue.
-- Applies the learner's selected focus and topic before questions are returned.
-- Review state remains isolated from the personal vocabulary table.

create or replace function public.get_exam_collection_scoped_training_queue(
    p_collection_id uuid,
    p_requested_group_size integer default null,
    p_include_choice_pool boolean default false,
    p_focus text default 'all',
    p_topic text default null
)
returns jsonb
language plpgsql
volatile
security invoker
set search_path = pg_catalog, public
as $function$
declare
    v_user_id uuid := auth.uid();
    v_group_size integer;
    v_group_number integer;
    v_first_unlearned_index integer;
    v_focus text := case when p_focus in ('all', 'due', 'new', 'weak') then p_focus else 'all' end;
    v_due_count integer := 0;
    v_fresh_count integer := 0;
    v_items jsonb := '[]'::jsonb;
    v_choice_pool jsonb := '[]'::jsonb;
begin
    if v_user_id is null then
        raise exception 'Authentication required.' using errcode = '42501';
    end if;

    select u.group_size into v_group_size
      from public.user_exam_collections u
     where u.user_id = v_user_id and u.collection_id = p_collection_id
     for update;
    if not found then
        raise exception 'This book is not in your personal library.' using errcode = 'P0002';
    end if;

    if p_requested_group_size in (10, 20) then
        v_group_size := p_requested_group_size;
    else
        v_group_size := greatest(1, least(20, coalesce(v_group_size, 20)));
    end if;

    -- Group progression is based on the complete book, not the selected topic.
    select min(ranked.rn - 1) into v_first_unlearned_index
      from (
          select row_number() over (order by w.sort_order, w.word) as rn, r.id as review_id
            from public.exam_collection_words w
            left join public.exam_collection_review_state r
              on r.user_id = v_user_id
             and r.collection_id = p_collection_id
             and r.collection_word_id = w.id
           where w.collection_id = p_collection_id
      ) ranked
     where ranked.review_id is null;

    v_group_number := case when v_first_unlearned_index is null then 0
        else floor(v_first_unlearned_index::numeric / v_group_size)::integer + 1 end;

    update public.user_exam_collections
       set group_size = v_group_size, current_group = v_group_number
     where user_id = v_user_id and collection_id = p_collection_id
       and (group_size is distinct from v_group_size or current_group is distinct from v_group_number);

    with ranked_words as (
        select w.*, row_number() over (order by w.sort_order, w.word) as rn
          from public.exam_collection_words w
         where w.collection_id = p_collection_id
    ),
    due_words as (
        select w.*, r.due_at, r.interval_days, r.ease_factor, r.repetitions,
               r.lapses, r.last_rating, r.last_reviewed_at, 0 as sort_bucket
          from ranked_words w
          join public.exam_collection_review_state r
            on r.user_id = v_user_id and r.collection_id = p_collection_id
           and r.collection_word_id = w.id
         where r.due_at <= now()
           and (nullif(btrim(p_topic), '') is null
                or lower(btrim(coalesce(w.topic, ''))) = lower(btrim(p_topic)))
    ),
    weak_words as (
        select w.*, r.due_at, r.interval_days, r.ease_factor, r.repetitions,
               r.lapses, r.last_rating, r.last_reviewed_at, 0 as sort_bucket
          from ranked_words w
          join public.exam_collection_review_state r
            on r.user_id = v_user_id and r.collection_id = p_collection_id
           and r.collection_word_id = w.id
         where (coalesce(r.lapses, 0) > 0 or r.last_rating = 'again'
                or coalesce(r.ease_factor, 2.5) < 2.1)
           and (nullif(btrim(p_topic), '') is null
                or lower(btrim(coalesce(w.topic, ''))) = lower(btrim(p_topic)))
    ),
    fresh_words as (
        select w.*, null::timestamptz as due_at, null::numeric as interval_days,
               null::numeric as ease_factor, null::integer as repetitions,
               null::integer as lapses, null::text as last_rating,
               null::timestamptz as last_reviewed_at, 1 as sort_bucket
          from ranked_words w
          left join public.exam_collection_review_state r
            on r.user_id = v_user_id and r.collection_id = p_collection_id
           and r.collection_word_id = w.id
         where r.id is null and v_group_number > 0
           and w.rn > ((v_group_number - 1) * v_group_size)
           and w.rn <= (v_group_number * v_group_size)
           and (nullif(btrim(p_topic), '') is null
                or lower(btrim(coalesce(w.topic, ''))) = lower(btrim(p_topic)))
    ),
    selected as (
        select * from due_words where v_focus in ('all', 'due')
        union all
        select * from weak_words where v_focus = 'weak'
        union all
        select * from fresh_words where v_focus in ('all', 'new')
    )
    select count(*) filter (where sort_bucket = 0),
           count(*) filter (where sort_bucket = 1),
           coalesce(jsonb_agg(
               jsonb_build_object(
                   'word', jsonb_build_object(
                       'id', id, 'word', word, 'meaning_zh', meaning_zh,
                       'meaning_en', meaning_en, 'meaning_fr', meaning_fr,
                       'meaning', coalesce(nullif(concat_ws(' / ',
                           nullif(btrim(meaning_zh), ''), nullif(btrim(meaning_en), '')), ''),
                           nullif(btrim(meaning_fr), ''), word),
                       'part_of_speech', part_of_speech, 'example_fr', example_fr,
                       'example_translation', example_translation, 'topic', topic,
                       'sort_order', sort_order
                   ),
                   'review', case when sort_bucket = 0 then jsonb_build_object(
                       'due_at', due_at, 'interval_days', interval_days,
                       'ease_factor', ease_factor, 'repetitions', repetitions,
                       'lapses', lapses, 'last_rating', last_rating,
                       'last_reviewed_at', last_reviewed_at
                   ) else null end
               )
               order by sort_bucket, due_at nulls last, rn nulls last, sort_order, word
           ), '[]'::jsonb)
      into v_due_count, v_fresh_count, v_items
      from selected;

    if p_include_choice_pool then
        select coalesce(jsonb_agg(jsonb_build_object(
                   'id', sample.id, 'word', sample.word,
                   'meaning_zh', sample.meaning_zh, 'meaning_en', sample.meaning_en,
                   'meaning_fr', sample.meaning_fr,
                   'meaning', coalesce(nullif(concat_ws(' / ',
                       nullif(btrim(sample.meaning_zh), ''), nullif(btrim(sample.meaning_en), '')), ''),
                       nullif(btrim(sample.meaning_fr), ''), sample.word),
                   'part_of_speech', sample.part_of_speech,
                   'example_fr', sample.example_fr,
                   'example_translation', sample.example_translation,
                   'topic', sample.topic, 'sort_order', sample.sort_order
               )), '[]'::jsonb)
          into v_choice_pool
          from (
              select w.* from public.exam_collection_words w
               where w.collection_id = p_collection_id
                 and (nullif(btrim(p_topic), '') is null
                      or lower(btrim(coalesce(w.topic, ''))) = lower(btrim(p_topic)))
               order by md5(w.id::text || v_user_id::text)
               limit 40
          ) sample;
    end if;

    return jsonb_build_object(
        'groupNumber', v_group_number, 'dueCount', v_due_count,
        'freshCount', v_fresh_count, 'focus', v_focus,
        'topic', nullif(btrim(p_topic), ''), 'items', v_items,
        'choicePool', v_choice_pool
    );
end;
$function$;

revoke all on function public.get_exam_collection_scoped_training_queue(uuid, integer, boolean, text, text)
    from public, anon;
grant execute on function public.get_exam_collection_scoped_training_queue(uuid, integer, boolean, text, text)
    to authenticated;
