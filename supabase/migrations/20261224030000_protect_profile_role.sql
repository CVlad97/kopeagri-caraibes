begin;
create or replace function kopeagri.protect_profile_role() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if current_user in ('anon','authenticated') then
    if tg_op = 'INSERT' then new.role := 'producteur';
    elsif new.role is distinct from old.role then
      raise exception 'Role not modifiable' using errcode = '42501';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists protect_profile_role on kopeagri.profiles;
create trigger protect_profile_role before insert or update on kopeagri.profiles
for each row execute function kopeagri.protect_profile_role();
commit;
