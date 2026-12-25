create table if not exists public.testimonials (id text primary key, position int not null default 0, publie boolean not null default false, data jsonb not null);
alter table public.testimonials enable row level security;
drop policy if exists "temoignages: lecture" on public.testimonials;
drop policy if exists "temoignages: admin" on public.testimonials;
create policy "temoignages: lecture" on public.testimonials for select to anon, authenticated using (publie or public.is_admin());
create policy "temoignages: admin" on public.testimonials for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.testimonials to anon, authenticated;
grant insert, update, delete on public.testimonials to authenticated;
