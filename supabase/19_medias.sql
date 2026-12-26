-- Phase A : médiathèque. Peut être exécuté plusieurs fois.
alter table public.media add column if not exists alt text not null default '', add column if not exists section text not null default '',
  add column if not exists published boolean not null default false, add column if not exists position int not null default 0;
drop policy if exists "media: publiées" on public.media;
create policy "media: publiées" on public.media for select to anon, authenticated using (published and kind = 'image' and section like 'adaptation-%');
grant select on public.media to anon;
