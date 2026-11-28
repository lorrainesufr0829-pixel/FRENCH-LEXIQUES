-- LEXIQUE: seed the fixed shared category catalogue.
-- Browsers only need SELECT; category creation is performed by this migration,
-- not by individual authenticated users.
insert into public.vocabulary_categories (name, category_type) values
  ('Business French', 'collection'),
  ('Legal French', 'collection'),
  ('Daily French', 'collection'),
  ('DELF A1', 'level'),
  ('DELF A2', 'level'),
  ('DELF B1', 'level'),
  ('DELF B2', 'level'),
  ('DALF C1', 'level'),
  ('DALF C2', 'level')
on conflict (name, category_type) do nothing;

alter table public.vocabulary_categories enable row level security;
grant select on public.vocabulary_categories to anon, authenticated;
revoke insert, update, delete on public.vocabulary_categories from anon, authenticated;

drop policy if exists "LEXIQUE categories are readable" on public.vocabulary_categories;
create policy "LEXIQUE categories are readable"
on public.vocabulary_categories for select to anon, authenticated
using (true);
