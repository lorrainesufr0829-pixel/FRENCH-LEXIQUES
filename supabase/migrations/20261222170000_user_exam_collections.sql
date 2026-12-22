-- LEXIQUE: per-user ownership of public vocabulary books.
-- This migration is intentionally additive and is NOT applied to production by this PR.
-- Existing review records are retained and used to backfill each learner's personal book link.
--
-- Versioning rule:
-- A collection becomes immutable once a learner joins it or has review history for it.
-- To publish changed content, create a new exam_collections row and set
-- supersedes_collection_id to the prior collection. Existing learner progress stays
-- attached to the original collection/version.

begin;

alter table public.exam_collections
    add column if not exists version_number integer not null default 1,
    add column if not exists supersedes_collection_id uuid;

do $$
begin
    if not exists (
        select 1 from pg_constraint
        where conname = 'exam_collections_version_number_check'
          and conrelid = 'public.exam_collections'::regclass
    ) then
        alter table public.exam_collections
            add constraint exam_collections_version_number_check
            check (version_number >= 1);
    end if;

    if not exists (
        select 1 from pg_constraint
        where conname = 'exam_collections_supersedes_collection_id_fkey'
          and conrelid = 'public.exam_collections'::regclass
    ) then
        alter table public.exam_collections
            add constraint exam_collections_supersedes_collection_id_fkey
            foreign key (supersedes_collection_id)
            references public.exam_collections(id)
            on delete restrict;
    end if;

    if not exists (
        select 1 from pg_constraint
        where conname = 'exam_collections_not_supersede_self_check'
          and conrelid = 'public.exam_collections'::regclass
    ) then
        alter table public.exam_collections
            add constraint exam_collections_not_supersede_self_check
            check (supersedes_collection_id is null or supersedes_collection_id <> id);
    end if;
end
$$;

create table if not exists public.user_exam_collections (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    collection_id uuid not null references public.exam_collections(id) on delete restrict,
    status text not null default 'active'
        check (status in ('active', 'archived')),
    current_group integer not null default 1
        check (current_group >= 0),
    group_size integer not null default 20
        check (group_size between 1 and 20),
    added_at timestamptz not null default now(),
    last_studied_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    unique (user_id, collection_id)
);

create index if not exists user_exam_collections_user_status_idx
    on public.user_exam_collections(user_id, status, added_at desc);
create index if not exists user_exam_collections_collection_idx
    on public.user_exam_collections(collection_id);

alter table public.user_exam_collections enable row level security;

-- Security-definer predicates avoid recursive RLS policy evaluation:
-- exam_collections policies consult user_exam_collections, while the join policy
-- also checks whether a collection is published.
create or replace function public.user_has_exam_collection(p_collection_id uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $function$
    select auth.uid() is not null
       and exists (
           select 1
           from public.user_exam_collections u
           where u.user_id = auth.uid()
             and u.collection_id = p_collection_id
       );
$function$;

create or replace function public.is_published_exam_collection(p_collection_id uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $function$
    select exists (
        select 1
        from public.exam_collections c
        where c.id = p_collection_id
          and c.is_published = true
    );
$function$;

revoke all on function public.user_has_exam_collection(uuid) from public;
revoke all on function public.is_published_exam_collection(uuid) from public;
grant execute on function public.user_has_exam_collection(uuid) to authenticated;
grant execute on function public.is_published_exam_collection(uuid) to authenticated;



drop policy if exists "Users read their own exam collections"
    on public.user_exam_collections;
create policy "Users read their own exam collections"
on public.user_exam_collections
for select to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users add published exam collections"
    on public.user_exam_collections;
create policy "Users add published exam collections"
on public.user_exam_collections
for insert to authenticated
with check (
    auth.uid() = user_id
    and public.is_published_exam_collection(collection_id)
);

drop policy if exists "Users update their own exam collection progress"
    on public.user_exam_collections;
create policy "Users update their own exam collection progress"
on public.user_exam_collections
for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users remove their own exam collections"
    on public.user_exam_collections;
create policy "Users remove their own exam collections"
on public.user_exam_collections
for delete to authenticated
using (auth.uid() = user_id);

grant select, insert, update, delete
    on public.user_exam_collections to authenticated;

-- Backfill learners who already have a review schedule for a public book.
-- The current Group is derived with the same stable ordering and 20-word boundary
-- used by study.js: sort_order, then French headword.
with user_books as (
    select distinct user_id, collection_id
    from public.exam_collection_review_state
),
ranked_words as (
    select
        w.collection_id,
        w.id as collection_word_id,
        row_number() over (
            partition by w.collection_id
            order by w.sort_order, w.word
        ) - 1 as zero_index
    from public.exam_collection_words w
),
progress as (
    select
        ub.user_id,
        ub.collection_id,
        min(rw.zero_index) filter (
            where rs.collection_word_id is null
        ) as first_unreviewed_index,
        min(rs.created_at) as first_studied_at,
        max(rs.last_reviewed_at) as last_studied_at
    from user_books ub
    join ranked_words rw
      on rw.collection_id = ub.collection_id
    left join public.exam_collection_review_state rs
      on rs.user_id = ub.user_id
     and rs.collection_id = ub.collection_id
     and rs.collection_word_id = rw.collection_word_id
    group by ub.user_id, ub.collection_id
)
insert into public.user_exam_collections (
    user_id, collection_id, status, current_group, group_size,
    added_at, last_studied_at
)
select
    p.user_id,
    p.collection_id,
    'active',
    case
        when p.first_unreviewed_index is null then 0
        else floor(p.first_unreviewed_index::numeric / 20)::integer + 1
    end,
    20,
    coalesce(p.first_studied_at, now()),
    p.last_studied_at
from progress p
on conflict (user_id, collection_id) do nothing;

-- Rejoining a previously removed book restores the Group from retained review rows.
create or replace function public.initialize_user_exam_collection_progress()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
    v_first_unreviewed_index integer;
    v_last_studied_at timestamptz;
begin
    if auth.uid() is not null and auth.uid() <> new.user_id then
        raise exception 'Cannot initialize another user''s vocabulary book progress.'
            using errcode = '42501';
    end if;

    select
        min(ranked.zero_index) filter (where state.collection_word_id is null),
        max(state.last_reviewed_at)
    into v_first_unreviewed_index, v_last_studied_at
    from (
        select
            w.id,
            row_number() over (order by w.sort_order, w.word) - 1 as zero_index
        from public.exam_collection_words w
        where w.collection_id = new.collection_id
    ) ranked
    left join public.exam_collection_review_state state
      on state.user_id = new.user_id
     and state.collection_id = new.collection_id
     and state.collection_word_id = ranked.id;

    if v_last_studied_at is not null then
        new.last_studied_at := v_last_studied_at;
        new.current_group := case
            when v_first_unreviewed_index is null then 0
            else floor(v_first_unreviewed_index::numeric / new.group_size)::integer + 1
        end;
    end if;

    return new;
end;
$$;

drop trigger if exists user_exam_collections_initialize_progress
    on public.user_exam_collections;
create trigger user_exam_collections_initialize_progress
before insert on public.user_exam_collections
for each row
execute function public.initialize_user_exam_collection_progress();

create or replace function public.protect_user_exam_collection_identity()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
    if new.id is distinct from old.id
       or new.user_id is distinct from old.user_id
       or new.collection_id is distinct from old.collection_id
       or new.added_at is distinct from old.added_at
       or new.created_at is distinct from old.created_at then
        raise exception 'A personal vocabulary book link cannot be reassigned.'
            using errcode = '55000';
    end if;
    new.updated_at := now();
    return new;
end;
$$;

drop trigger if exists user_exam_collections_protect_identity
    on public.user_exam_collections;
create trigger user_exam_collections_protect_identity
before update on public.user_exam_collections
for each row
execute function public.protect_user_exam_collection_identity();

-- Keep Group and last-studied metadata synchronized with successful SM-2 writes.
create or replace function public.sync_user_exam_collection_progress()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
    v_group_size integer;
    v_first_unreviewed_index integer;
begin
    select u.group_size
      into v_group_size
      from public.user_exam_collections u
     where u.user_id = new.user_id
       and u.collection_id = new.collection_id;

    if not found then
        return new;
    end if;

    select min(ranked.zero_index)
      into v_first_unreviewed_index
      from (
          select
              w.id,
              row_number() over (order by w.sort_order, w.word) - 1 as zero_index
          from public.exam_collection_words w
          where w.collection_id = new.collection_id
      ) ranked
     where not exists (
         select 1
         from public.exam_collection_review_state state
         where state.user_id = new.user_id
           and state.collection_id = new.collection_id
           and state.collection_word_id = ranked.id
     );

    update public.user_exam_collections
       set current_group = case
               when v_first_unreviewed_index is null then 0
               else floor(v_first_unreviewed_index::numeric / v_group_size)::integer + 1
           end,
           last_studied_at = greatest(
               coalesce(last_studied_at, new.last_reviewed_at),
               coalesce(new.last_reviewed_at, now())
           ),
           updated_at = now()
     where user_id = new.user_id
       and collection_id = new.collection_id;

    return new;
end;
$$;

drop trigger if exists exam_collection_review_state_sync_progress
    on public.exam_collection_review_state;
create trigger exam_collection_review_state_sync_progress
after insert or update on public.exam_collection_review_state
for each row
execute function public.sync_user_exam_collection_progress();

-- A learner who joined a book can still read it after it is unpublished.
drop policy if exists "Joined exam collections are readable"
    on public.exam_collections;
create policy "Joined exam collections are readable"
on public.exam_collections
for select to authenticated
using (
    public.user_has_exam_collection(exam_collections.id)
);

drop policy if exists "Words in joined exam collections are readable"
    on public.exam_collection_words;
create policy "Words in joined exam collections are readable"
on public.exam_collection_words
for select to authenticated
using (
    public.user_has_exam_collection(exam_collection_words.collection_id)
);

-- Review-state reads/writes require an active personal relationship.
-- Rows are retained when a user removes a book and become accessible again on rejoin.
drop policy if exists "Users manage their own exam collection review state"
    on public.exam_collection_review_state;
create policy "Users manage their own exam collection review state"
on public.exam_collection_review_state
for all to authenticated
using (
    auth.uid() = user_id
    and public.user_has_exam_collection(exam_collection_review_state.collection_id)
)
with check (
    auth.uid() = user_id
    and public.user_has_exam_collection(exam_collection_review_state.collection_id)
    and exists (
        select 1
        from public.exam_collection_words w
        where w.id = collection_word_id
          and w.collection_id = exam_collection_review_state.collection_id
    )
);

-- Physical deletion must never cascade through a learner's review history.
alter table public.exam_collection_review_state
    drop constraint if exists exam_collection_review_state_collection_id_fkey;
alter table public.exam_collection_review_state
    add constraint exam_collection_review_state_collection_id_fkey
    foreign key (collection_id)
    references public.exam_collections(id)
    on delete restrict;

alter table public.exam_collection_review_state
    drop constraint if exists exam_collection_review_state_collection_word_id_fkey;
alter table public.exam_collection_review_state
    add constraint exam_collection_review_state_collection_word_id_fkey
    foreign key (collection_word_id)
    references public.exam_collection_words(id)
    on delete restrict;

-- Freeze the content of a book as soon as it has a learner or review history.
-- Publishing status, display order, derived word_count and updated_at remain editable.
create or replace function public.prevent_mutating_joined_exam_collection()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
    v_collection_id uuid;
begin
    v_collection_id := case when tg_op = 'DELETE' then old.id else new.id end;

    if exists (
        select 1 from public.user_exam_collections u
        where u.collection_id = v_collection_id
    ) or exists (
        select 1 from public.exam_collection_review_state r
        where r.collection_id = v_collection_id
    ) then
        if row(
            new.id, new.title, new.subtitle, new.description, new.level, new.book_type,
            new.publisher, new.cover_url, new.version_number, new.supersedes_collection_id,
            new.created_by, new.created_at
        ) is distinct from row(
            old.id, old.title, old.subtitle, old.description, old.level, old.book_type,
            old.publisher, old.cover_url, old.version_number, old.supersedes_collection_id,
            old.created_by, old.created_at
        ) then
            raise exception 'This vocabulary book version is locked because learners have joined or reviewed it. Create a new collection version instead.'
                using errcode = '55000';
        end if;
    end if;

    return new;
end;
$$;

drop trigger if exists exam_collections_prevent_mutating_joined
    on public.exam_collections;
create trigger exam_collections_prevent_mutating_joined
before update on public.exam_collections
for each row
execute function public.prevent_mutating_joined_exam_collection();

create or replace function public.prevent_mutating_joined_exam_collection_words()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
    v_collection_id uuid;
begin
    v_collection_id := case when tg_op = 'DELETE' then old.collection_id else new.collection_id end;

    if exists (
        select 1 from public.user_exam_collections u
        where u.collection_id = v_collection_id
    ) or exists (
        select 1 from public.exam_collection_review_state r
        where r.collection_id = v_collection_id
    ) or (
        tg_op = 'UPDATE'
        and (
            exists (select 1 from public.user_exam_collections u where u.collection_id = old.collection_id)
            or exists (select 1 from public.exam_collection_review_state r where r.collection_id = old.collection_id)
        )
    ) then
        if tg_op = 'UPDATE'
           and row(
               new.id, new.collection_id, new.word, new.meaning_zh, new.meaning_en,
               new.meaning_fr, new.part_of_speech, new.example_fr,
               new.example_translation, new.topic, new.sort_order, new.created_at
           ) is not distinct from row(
               old.id, old.collection_id, old.word, old.meaning_zh, old.meaning_en,
               old.meaning_fr, old.part_of_speech, old.example_fr,
               old.example_translation, old.topic, old.sort_order, old.created_at
           ) then
            return new;
        end if;

        raise exception 'Words in a joined or studied vocabulary book are immutable. Create a new collection version instead.'
            using errcode = '55000';
    end if;

    if tg_op = 'DELETE' then
        return old;
    end if;
    return new;
end;
$$;

drop trigger if exists exam_collection_words_prevent_mutating_joined
    on public.exam_collection_words;
create trigger exam_collection_words_prevent_mutating_joined
before insert or update or delete on public.exam_collection_words
for each row
execute function public.prevent_mutating_joined_exam_collection_words();

commit;
