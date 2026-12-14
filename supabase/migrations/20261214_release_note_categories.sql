-- Align release-note editorial categories with the administrator review form.
-- Translate legacy values before replacing the check constraint.
update public.release_notes
set change_type = case change_type
  when 'feature' then 'added'
  when 'improvement' then 'improved'
  when 'fix' then 'fixed'
  when 'content' then 'improved'
  else change_type
end
where change_type in ('feature','improvement','fix','content');

alter table public.release_notes drop constraint if exists release_notes_change_type_check;
alter table public.release_notes add constraint release_notes_change_type_check
  check (change_type in ('added','improved','fixed','security','maintenance'));
