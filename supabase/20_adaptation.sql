-- Phases B et C : page Adaptation. Peut être exécuté plusieurs fois.
create table if not exists public.adapt_items (id uuid primary key default gen_random_uuid(), type text not null check (type in ('categorie','equipement','realisation','faq','etape','module')), slug text not null, data jsonb not null default '{}', position int not null default 0, published boolean not null default false, unique (type, slug));
alter table public.adapt_items enable row level security;
drop policy if exists "adapt: publiés" on public.adapt_items; drop policy if exists "adapt: admin" on public.adapt_items;
create policy "adapt: publiés" on public.adapt_items for select to anon, authenticated using (published);
create policy "adapt: admin" on public.adapt_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.adapt_items to anon; grant select, insert, update, delete on public.adapt_items to authenticated;
-- Demandes : écrites par le serveur seulement (clé service), lues par les administrateurs
create table if not exists public.adapt_demandes (id uuid primary key default gen_random_uuid(), nom text not null, telephone text not null, data jsonb not null default '{}', fichiers text[] not null default '{}', statut text not null default 'nouvelle', created_at timestamptz not null default now());
alter table public.adapt_demandes enable row level security;
drop policy if exists "demandes: admin" on public.adapt_demandes;
create policy "demandes: admin" on public.adapt_demandes for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.adapt_demandes from anon; grant select, update, delete on public.adapt_demandes to authenticated; grant all on public.adapt_demandes, public.adapt_items to service_role;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('demandes', 'demandes', false, 4194304, array['image/jpeg','image/png','image/webp','application/pdf']) on conflict (id) do update set public = false, file_size_limit = 4194304;
drop policy if exists "demandes: fichiers admin" on storage.objects;
create policy "demandes: fichiers admin" on storage.objects for all to authenticated using (bucket_id = 'demandes' and public.is_admin()) with check (bucket_id = 'demandes' and public.is_admin());
-- Contenus de départ : catégories NON publiées, à publier selon votre offre réelle
insert into public.adapt_items (type, slug, data, position, published) values
 ('categorie','acceleration','{"titre": "Accélération adaptée"}',0,false),
 ('categorie','freinage','{"titre": "Freinage adapté"}',1,false),
 ('categorie','acceleration-freinage','{"titre": "Accélération et freinage combinés"}',2,false),
 ('categorie','commandes-volant','{"titre": "Commandes centralisées au volant"}',3,false),
 ('categorie','direction','{"titre": "Direction et commandes adaptées"}',4,false),
 ('categorie','transfert','{"titre": "Aides au transfert"}',5,false),
 ('categorie','acces-poste','{"titre": "Accès au poste de conduite"}',6,false),
 ('categorie','transport-fauteuil','{"titre": "Transport et rangement du fauteuil"}',7,false),
 ('categorie','sur-mesure','{"titre": "Adaptations personnalisées"}',8,false),
 ('etape','etape-1','{"titre": "Présentation du besoin"}',0,true),
 ('etape','etape-2','{"titre": "Échange avec notre équipe"}',1,true),
 ('etape','etape-3','{"titre": "Étude du véhicule et des besoins"}',2,true),
 ('etape','etape-4','{"titre": "Choix des solutions adaptées"}',3,true),
 ('etape','etape-5','{"titre": "Installation et adaptation"}',4,true),
 ('etape','etape-6','{"titre": "Vérification et essais"}',5,true),
 ('etape','etape-7','{"titre": "Accompagnement et prise en main"}',6,true)
on conflict (type, slug) do nothing;
