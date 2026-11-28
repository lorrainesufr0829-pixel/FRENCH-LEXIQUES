-- LEXIQUE: public exam vocabulary collections with admin-managed publishing.
create table if not exists public.exam_collections (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  description text,
  level text not null check (level in ('DELF A1','DELF A2','DELF B1','DELF B2','DALF C1','DALF C2')),
  book_type text not null default 'other' check (book_type in ('progressive','media','exam-prep','other')),
  publisher text,
  cover_url text,
  word_count integer not null default 0 check (word_count >= 0),
  is_published boolean not null default false,
  sort_order integer not null default 100,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.exam_collection_words (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.exam_collections(id) on delete cascade,
  word text not null,
  meaning_zh text,
  meaning_en text,
  meaning_fr text,
  part_of_speech text,
  example_fr text,
  example_translation text,
  topic text,
  sort_order integer not null default 100,
  created_at timestamptz not null default now(),
  constraint exam_collection_words_unique unique(collection_id,word)
);

create index if not exists exam_collections_public_order_idx
  on public.exam_collections(is_published,sort_order,title);
create index if not exists exam_collection_words_collection_order_idx
  on public.exam_collection_words(collection_id,sort_order,word);

-- This category lets words added from exam books appear in the existing Library filters.
insert into public.vocabulary_categories(name,category_type)
values ('Exam Collections','collection')
on conflict(name,category_type) do nothing;

-- Ensure all supported levels are available for imported exam words.
insert into public.vocabulary_categories(name,category_type) values
 ('DELF A1','level'),('DELF A2','level'),('DELF B1','level'),
 ('DELF B2','level'),('DALF C1','level'),('DALF C2','level')
on conflict(name,category_type) do nothing;

alter table public.exam_collections enable row level security;
alter table public.exam_collection_words enable row level security;

grant select on public.exam_collections,public.exam_collection_words to anon,authenticated;
grant insert,update,delete on public.exam_collections,public.exam_collection_words to authenticated;

drop policy if exists "Published exam collections are readable" on public.exam_collections;
create policy "Published exam collections are readable"
on public.exam_collections for select to anon,authenticated
using(is_published=true);

drop policy if exists "Exam collection admin can read all" on public.exam_collections;
create policy "Exam collection admin can read all"
on public.exam_collections for select to authenticated
using(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com');

drop policy if exists "Exam collection admin can insert" on public.exam_collections;
create policy "Exam collection admin can insert"
on public.exam_collections for insert to authenticated
with check(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com' and created_by=auth.uid());

drop policy if exists "Exam collection admin can update" on public.exam_collections;
create policy "Exam collection admin can update"
on public.exam_collections for update to authenticated
using(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com')
with check(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com');

drop policy if exists "Exam collection admin can delete" on public.exam_collections;
create policy "Exam collection admin can delete"
on public.exam_collections for delete to authenticated
using(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com');

drop policy if exists "Words in published exam collections are readable" on public.exam_collection_words;
create policy "Words in published exam collections are readable"
on public.exam_collection_words for select to anon,authenticated
using(exists(select 1 from public.exam_collections c where c.id=collection_id and c.is_published=true));

drop policy if exists "Exam collection word admin can read all" on public.exam_collection_words;
create policy "Exam collection word admin can read all"
on public.exam_collection_words for select to authenticated
using(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com');

drop policy if exists "Exam collection word admin can insert" on public.exam_collection_words;
create policy "Exam collection word admin can insert"
on public.exam_collection_words for insert to authenticated
with check(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com');

drop policy if exists "Exam collection word admin can update" on public.exam_collection_words;
create policy "Exam collection word admin can update"
on public.exam_collection_words for update to authenticated
using(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com')
with check(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com');

drop policy if exists "Exam collection word admin can delete" on public.exam_collection_words;
create policy "Exam collection word admin can delete"
on public.exam_collection_words for delete to authenticated
using(lower(coalesce(auth.jwt()->>'email',''))='lorrainesufr@outlook.com');

create or replace function public.set_exam_collection_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at=now(); return new; end;
$$;
drop trigger if exists exam_collections_updated_at on public.exam_collections;
create trigger exam_collections_updated_at before update on public.exam_collections
for each row execute function public.set_exam_collection_updated_at();

create or replace function public.refresh_exam_collection_word_count()
returns trigger language plpgsql as $$
declare target_id uuid;
begin
  target_id := coalesce(new.collection_id,old.collection_id);
  update public.exam_collections
    set word_count=(select count(*) from public.exam_collection_words where collection_id=target_id),
        updated_at=now()
    where id=target_id;
  if tg_op='UPDATE' and old.collection_id<>new.collection_id then
    update public.exam_collections
      set word_count=(select count(*) from public.exam_collection_words where collection_id=old.collection_id),
          updated_at=now()
      where id=old.collection_id;
  end if;
  return coalesce(new,old);
end;
$$;
drop trigger if exists exam_collection_words_count on public.exam_collection_words;
create trigger exam_collection_words_count
after insert or update or delete on public.exam_collection_words
for each row execute function public.refresh_exam_collection_word_count();
