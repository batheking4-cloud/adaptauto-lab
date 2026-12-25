-- Constructeur de site. Peut être exécuté plusieurs fois.
create table if not exists public.cms_pages (id uuid primary key default gen_random_uuid(), slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), title text not null, description text not null default '', share_image text not null default '', published jsonb, updated_at timestamptz not null default now());
create table if not exists public.cms_drafts (page_id uuid primary key references public.cms_pages(id) on delete cascade, data jsonb not null, updated_at timestamptz not null default now());
create table if not exists public.cms_versions (id bigint generated always as identity primary key, page_id uuid not null references public.cms_pages(id) on delete cascade, data jsonb not null, created_at timestamptz not null default now());
alter table public.cms_pages enable row level security; alter table public.cms_drafts enable row level security; alter table public.cms_versions enable row level security;
drop policy if exists "cms: pages publiées" on public.cms_pages; drop policy if exists "cms: admin pages" on public.cms_pages;
drop policy if exists "cms: admin brouillons" on public.cms_drafts; drop policy if exists "cms: admin versions" on public.cms_versions;
create policy "cms: pages publiées" on public.cms_pages for select to anon, authenticated using (published is not null);
create policy "cms: admin pages" on public.cms_pages for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "cms: admin brouillons" on public.cms_drafts for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "cms: admin versions" on public.cms_versions for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.cms_pages to anon;
grant select, insert, update, delete on public.cms_pages, public.cms_drafts, public.cms_versions to authenticated;
