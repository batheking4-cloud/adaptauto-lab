-- ADAPT'AUTO LAB - Site public : contenus gérés depuis l'administration + galerie. Ne supprime rien. Relançable.
create table if not exists public.site_content (key text primary key, value jsonb not null, updated_at timestamptz not null default now());
create table if not exists public.gallery_photos (id uuid primary key default gen_random_uuid(), path text not null, caption text not null default '', position int not null default 0, created_at timestamptz not null default now());
alter table public.site_content enable row level security; alter table public.gallery_photos enable row level security;
drop policy if exists "site: lecture publique" on public.site_content; drop policy if exists "site: admin écrit" on public.site_content;
drop policy if exists "galerie: lecture publique" on public.gallery_photos; drop policy if exists "galerie: admin écrit" on public.gallery_photos;
create policy "site: lecture publique" on public.site_content for select to anon, authenticated using (true);
create policy "site: admin écrit" on public.site_content for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "galerie: lecture publique" on public.gallery_photos for select to anon, authenticated using (true);
create policy "galerie: admin écrit" on public.gallery_photos for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.site_content, public.gallery_photos to anon, authenticated;
-- Les photos de la galerie sont envoyées dans le stockage existant « media » (dossier site/gallery), déjà ouvert en écriture à l'administrateur.
