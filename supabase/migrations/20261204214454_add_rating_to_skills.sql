-- 1. New column: a 1 to 5 star rating
alter table public.skills
  add column rating smallint not null default 1
  constraint skills_rating_range check (rating between 1 and 5);

-- 2. Data migration: give existing rows a rating based on their level
update public.skills
set rating = case level
  when 'expert' then 5
  when 'intermediate' then 3
  when 'learning' then 2
  else 1
end;
