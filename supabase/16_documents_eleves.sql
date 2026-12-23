create table if not exists public.student_documents(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null, path text not null unique, created_at timestamptz not null default now());
alter table public.student_documents enable row level security;
drop policy if exists "docs: lecture" on public.student_documents;
create policy "docs: lecture" on public.student_documents for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "docs: admin" on public.student_documents;
create policy "docs: admin" on public.student_documents for all to authenticated using (public.is_admin()) with check (public.is_admin());
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
  values ('documents','documents',false,10485760,array['application/pdf']) on conflict (id) do nothing;
drop policy if exists "documents: lecture" on storage.objects;
create policy "documents: lecture" on storage.objects for select to authenticated
  using (bucket_id='documents' and (public.is_admin() or (storage.foldername(name))[1] = auth.uid()::text));
drop policy if exists "documents: admin" on storage.objects;
create policy "documents: admin" on storage.objects for all to authenticated
  using (bucket_id='documents' and public.is_admin()) with check (bucket_id='documents' and public.is_admin());
