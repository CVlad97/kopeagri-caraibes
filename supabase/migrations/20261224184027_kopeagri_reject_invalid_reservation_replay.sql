CREATE OR REPLACE FUNCTION kopeagri.reserve_pilot_lot(p_lot uuid, p_qty numeric, p_request uuid, p_delivery text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); l kopeagri.lots%rowtype; prior kopeagri.orders%rowtype; new_id uuid; buyer text;
begin
 if u is null or not exists(select 1 from kopeagri.commerce_settings where pilot_enabled) then raise exception 'Pilote fermé'; end if;
 if p_lot is null or p_request is null or p_qty is null or p_qty<=0 or p_qty>1000000000 or p_qty<>round(p_qty,3) or length(trim(coalesce(p_delivery,''))) not between 1 and 1000 then raise exception 'Lot, quantité et retrait/livraison requis'; end if;
 select coalesce(nullif(company,''),full_name) into buyer from kopeagri.partner_applications where user_id=u and status='approved' and role in ('acheteur_b2b','acheteur_b2c','gie','fournisseur');
 if buyer is null then raise exception 'Dossier acheteur validé requis'; end if;
 perform pg_advisory_xact_lock(hashtextextended(u::text||p_request::text,0));
 select * into prior from kopeagri.orders where owner_id=u and request_key=p_request;
 if found then
  if prior.lot_id is distinct from p_lot or prior.quantity is distinct from p_qty or prior.delivery_info is distinct from p_delivery then raise exception 'Clé de requête déjà utilisée'; end if;
  return prior.id;
 end if;
 select * into l from kopeagri.lots where id=p_lot for update;
 if not found or not l.active or l.owner_id is null or l.owner_id=u or l.qty<p_qty or l.status<>'available' then raise exception 'Lot indisponible ou stock insuffisant'; end if;
 if not exists(select 1 from kopeagri.partner_applications where user_id=l.owner_id and status='approved') then raise exception 'Vendeur non validé'; end if;
 new_id:=gen_random_uuid();
 insert into kopeagri.orders(id,owner_id,seller_id,lot_id,quantity,request_key,ref,buyer_name,items,total,commission,status,order_date,delivery_info)
 values(new_id,u,l.owner_id,l.id,p_qty,p_request,'KA-'||upper(substr(replace(new_id::text,'-',''),1,12)),buyer,jsonb_build_array(jsonb_build_object('product',l.product,'qty',p_qty,'unit',l.unit,'price',l.price_per_unit)),round(p_qty*l.price_per_unit::numeric,2),0,'reserved',current_date::text,p_delivery);
 update kopeagri.lots set qty=(qty::numeric-p_qty),updated_at=now() where id=l.id;
 insert into kopeagri.order_events(order_id,actor_id,status,note) values(new_id,u,'reserved','Demande pilote; aucun paiement déclenché.');
 return new_id;
end $function$
;
