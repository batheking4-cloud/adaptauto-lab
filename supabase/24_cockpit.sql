-- Cockpit élève : totaux par catégorie, uniquement pour le compte connecté. Peut être relancé sans risque.
create or replace function public.mes_categories() returns jsonb
language sql stable security definer set search_path = public as $$
  with a as (select q.category c, aa.is_correct ok, aa.created_at d from public.attempt_answers aa
             join public.questions q on q.id = aa.question_id where aa.user_id = auth.uid()),
       w as (select c, max(d) filter (where not ok) derniere from a group by c),
       x as (select a.c categorie, count(*) total, count(*) filter (where not a.ok) erreurs,
                    count(*) filter (where a.ok and (w.derniere is null or a.d > w.derniere)) serie
             from a join w using (c) group by a.c)
  select coalesce(jsonb_agg(x order by erreurs desc, categorie), '[]'::jsonb) from x
$$;
revoke all on function public.mes_categories() from public, anon;
grant execute on function public.mes_categories() to authenticated;
