begin;
-- Ownership policies are scoped exclusively to the KopéAgri schema.
do $$
declare t text;
begin
  foreach t in array array['producteurs','logistics_providers','distributors','parcelles','resources','rfq'] loop
    execute format('alter table kopeagri.%I alter column owner_id set default auth.uid()', t);
    execute format('drop policy if exists auth_insert on kopeagri.%I', t);
    execute format('drop policy if exists auth_update on kopeagri.%I', t);
    execute format('create policy auth_insert on kopeagri.%I for insert to authenticated with check (owner_id = (select auth.uid()))', t);
    execute format('create policy auth_update on kopeagri.%I for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()))', t);
  end loop;
end $$;
drop policy if exists auth_select on kopeagri.parcelles;
create policy parcelles_read on kopeagri.parcelles for select to authenticated using (owner_id=(select auth.uid()));
alter table kopeagri.bookings add column if not exists owner_id uuid references auth.users(id);
alter table kopeagri.bookings alter column owner_id set default auth.uid();
drop policy if exists auth_select on kopeagri.bookings;
drop policy if exists auth_insert on kopeagri.bookings;
drop policy if exists auth_update on kopeagri.bookings;
create policy bookings_read on kopeagri.bookings for select to authenticated using (owner_id=(select auth.uid()) or exists (select 1 from kopeagri.resources r where r.id::text=bookings.resource_id and r.owner_id=(select auth.uid())));
create policy bookings_insert on kopeagri.bookings for insert to authenticated with check (owner_id=(select auth.uid()));
create policy bookings_update on kopeagri.bookings for update to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
drop policy if exists billing_owner on kopeagri.billing_documents;
create policy billing_owner on kopeagri.billing_documents for all to authenticated using(owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
drop policy if exists billing_lines_owner on kopeagri.billing_lines;
create policy billing_lines_owner on kopeagri.billing_lines for all to authenticated using (exists(select 1 from kopeagri.billing_documents d where d.id=document_id and d.owner_id=(select auth.uid()))) with check (exists(select 1 from kopeagri.billing_documents d where d.id=document_id and d.owner_id=(select auth.uid())));
drop policy if exists qonto_owner on kopeagri.qonto_transactions;
create policy qonto_owner on kopeagri.qonto_transactions for select to authenticated using(owner_id=(select auth.uid()));
drop policy if exists subs_owner on kopeagri.subscriptions;
create policy subs_owner on kopeagri.subscriptions for select to authenticated using(user_id=(select auth.uid()));
drop policy if exists commissions_select on kopeagri.commissions;
create policy commissions_select on kopeagri.commissions for select to authenticated using(user_id=(select auth.uid()));
drop policy if exists auth_insert on kopeagri.notifications;
drop policy if exists auth_select on kopeagri.notifications;
drop policy if exists auth_update on kopeagri.notifications;
create policy auth_select on kopeagri.notifications for select to authenticated using(user_id=(select auth.uid()));
drop policy if exists auth_all on kopeagri.document_counters;
commit;
