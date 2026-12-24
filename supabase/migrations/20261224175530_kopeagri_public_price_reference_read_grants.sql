begin;
do $$
begin
  if not (select relrowsecurity from pg_class where oid='kopeagri.price_references'::regclass) then raise exception 'RLS missing'; end if;
  if not (select 'security_invoker=true'=any(coalesce(reloptions,array[]::text[])) from pg_class where oid='api.price_references'::regclass) then raise exception 'invoker view missing'; end if;
  if (select count(*) from kopeagri.price_references) <> 0 then raise exception 'review existing references first'; end if;
end $$;
grant select (id, product, commune, avg_price, unit, source, created_at) on kopeagri.price_references to anon, authenticated;
set local role anon;
select id, product, commune, avg_price, unit, source, created_at from api.price_references limit 0;
reset role;
set local role authenticated;
select id, product, commune, avg_price, unit, source, created_at from api.price_references limit 0;
reset role;
commit;
