-- ADAPT'AUTO LAB - Photos de profil (stockage existant « media »), contrôle administratif. Ne supprime rien. Relançable.
alter table public.profiles add column if not exists avatar_path text;
alter table public.app_settings add column if not exists students_can_edit_avatar boolean not null default true;

-- Garde-fou côté serveur : un élève ne peut modifier QUE sa photo, seulement si l'administration l'autorise
create or replace function public.profiles_guard_avatar() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.avatar_path is distinct from old.avatar_path and not public.is_admin() then
    if not coalesce((select students_can_edit_avatar from public.app_settings where id = 1), true) then
      raise exception 'La modification de la photo est désactivée par l''administration.'; end if;
    if new.avatar_path is not null and new.avatar_path not like ('avatars/' || auth.uid()::text || '/%') then
      raise exception 'Chemin de photo non autorisé.'; end if;
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard_avatar on public.profiles;
create trigger profiles_guard_avatar before update on public.profiles for each row execute function public.profiles_guard_avatar();

-- Stockage : l'élève écrit uniquement dans avatars/<son identifiant>/ ; l'administrateur garde tous les droits (politiques existantes)
drop policy if exists "avatars: élève ajoute" on storage.objects; drop policy if exists "avatars: élève remplace" on storage.objects; drop policy if exists "avatars: élève supprime" on storage.objects;
create policy "avatars: élève ajoute" on storage.objects for insert to authenticated with check (bucket_id = 'media' and (storage.foldername(name))[1] = 'avatars' and (storage.foldername(name))[2] = auth.uid()::text
  and coalesce((select students_can_edit_avatar from public.app_settings where id = 1), true));
create policy "avatars: élève remplace" on storage.objects for update to authenticated using (bucket_id = 'media' and (storage.foldername(name))[1] = 'avatars' and (storage.foldername(name))[2] = auth.uid()::text
  and coalesce((select students_can_edit_avatar from public.app_settings where id = 1), true));
create policy "avatars: élève supprime" on storage.objects for delete to authenticated using (bucket_id = 'media' and (storage.foldername(name))[1] = 'avatars' and (storage.foldername(name))[2] = auth.uid()::text
  and coalesce((select students_can_edit_avatar from public.app_settings where id = 1), true));
