-- api.profiles is SECURITY INVOKER; owner RLS remains active, no anonymous or write grant.
GRANT SELECT (id,email,full_name,role,commune,phone,avatar_url,bio,siret,rib,company_name,address,latitude,longitude,active,onboarding_complete,created_at,updated_at) ON kopeagri.profiles TO authenticated;
