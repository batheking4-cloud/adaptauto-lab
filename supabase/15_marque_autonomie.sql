-- Remplace l'ancien nom dans toutes les colonnes texte et JSON du schéma public.
do $$
declare r record; pat text := 'ADAPT(''|’)?AUTO|Adapt(''|’)?[Aa]uto';
begin
  for r in select c.table_name t, c.column_name col, c.data_type d from information_schema.columns c
    join information_schema.tables x using (table_schema, table_name)
    where c.table_schema='public' and x.table_type='BASE TABLE' and c.is_generated='NEVER'
      and c.data_type in ('text','character varying','jsonb')
  loop
    execute format('update public.%I set %I = regexp_replace(%I::text, $1, ''AUTO’NOMIE'', ''g'')%s where %I::text ~ $1',
      r.t, r.col, r.col, case when r.d='jsonb' then '::jsonb' else '' end, r.col) using pat;
  end loop;
end $$;
