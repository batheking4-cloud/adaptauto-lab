-- Demandes de devis « Conception de Simulateurs ». Peut être exécuté plusieurs fois.
create table if not exists public.simu_demandes (id uuid primary key default gen_random_uuid(), nom text not null, telephone text not null, data jsonb not null default '{}', statut text not null default 'nouvelle', created_at timestamptz not null default now());
alter table public.simu_demandes enable row level security;
drop policy if exists "simu: admin" on public.simu_demandes;
create policy "simu: admin" on public.simu_demandes for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.simu_demandes from anon; grant select, update, delete on public.simu_demandes to authenticated; grant all on public.simu_demandes to service_role;
