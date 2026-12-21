-- Per-user SM-2 review schedule for words in public exam collections.
-- Kept separate from vocabulary_review_state because book words do not belong
-- to the user's private vocabulary table.
create table if not exists public.exam_collection_review_state (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    collection_id uuid not null references public.exam_collections(id) on delete cascade,
    collection_word_id uuid not null references public.exam_collection_words(id) on delete cascade,
    due_at timestamptz not null default now(),
    interval_days numeric(10,4) not null default 0,
    ease_factor numeric(4,2) not null default 2.50,
    repetitions integer not null default 0,
    lapses integer not null default 0,
    last_rating text check (last_rating in ('again','hard','good','easy')),
    last_reviewed_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    unique (user_id, collection_word_id),
    constraint exam_collection_review_word_book_fk
      foreign key (collection_word_id, collection_id)
      references public.exam_collection_words(id, collection_id)
      on delete cascade
);
create index if not exists exam_collection_review_due_idx
    on public.exam_collection_review_state(user_id, collection_id, due_at);
alter table public.exam_collection_review_state enable row level security;
drop policy if exists "Users manage their own exam collection review state"
    on public.exam_collection_review_state;
create policy "Users manage their own exam collection review state"
on public.exam_collection_review_state
for all to authenticated
using (auth.uid() = user_id)
with check (
    auth.uid() = user_id
    and exists (
        select 1
        from public.exam_collection_words w
        join public.exam_collections c on c.id = w.collection_id
        where w.id = collection_word_id
          and w.collection_id = collection_id
          and c.is_published = true
    )
);
grant select, insert, update, delete
    on public.exam_collection_review_state to authenticated;
