-- Phase D : AutoBot. Peut être exécuté plusieurs fois.
create table if not exists public.bot_config (id int primary key default 1 check (id = 1), instructions text not null default '', modele text not null default 'claude-haiku-5-5', conservation_jours int not null default 30, limite_jour int not null default 200);
create table if not exists public.bot_knowledge (id uuid primary key default gen_random_uuid(), question text not null, reponse text not null, publie boolean not null default true);
create table if not exists public.bot_messages (id uuid primary key default gen_random_uuid(), conv text not null, question text not null, reponse text not null, connu boolean not null default true, created_at timestamptz not null default now());
alter table public.bot_config enable row level security; alter table public.bot_knowledge enable row level security; alter table public.bot_messages enable row level security;
drop policy if exists "bot: config" on public.bot_config; drop policy if exists "bot: savoir" on public.bot_knowledge; drop policy if exists "bot: messages" on public.bot_messages;
create policy "bot: config" on public.bot_config for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "bot: savoir" on public.bot_knowledge for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "bot: messages" on public.bot_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.bot_config, public.bot_knowledge, public.bot_messages from anon;
grant select, insert, update, delete on public.bot_config, public.bot_knowledge, public.bot_messages to authenticated;
grant all on public.bot_config, public.bot_knowledge, public.bot_messages to service_role;
insert into public.bot_config (id) values (1) on conflict (id) do nothing;
