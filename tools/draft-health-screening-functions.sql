-- DEVELOPMENT ONLY. Requires draft-health-screening-schema.sql.
-- Do not execute against production. No API execution privileges are granted.
begin;
create table public.client_health_coach_grants (
  client_id uuid not null references auth.users(id) on delete restrict,
  coach_id uuid not null references auth.users(id) on delete restrict,
  document_version text not null check (length(document_version) between 1 and 80),
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  primary key(client_id,coach_id),
  check(client_id <> coach_id),
  check(revoked_at is null or revoked_at >= granted_at)
);
alter table public.client_health_coach_grants enable row level security;
alter table public.client_health_coach_grants force row level security;
revoke all on public.client_health_coach_grants from public, anon, authenticated;

-- Release switch is deliberately locked. No approved documents exist yet.
create table public.health_screening_release_config (
  singleton boolean primary key default true check(singleton),
  enabled boolean not null default false,
  questionnaire_version text not null,
  privacy_version text not null,
  safety_version text not null,
  participation_version text not null
);
insert into public.health_screening_release_config
(singleton,enabled,questionnaire_version,privacy_version,safety_version,participation_version)
values(true,false,'DRAFT','DRAFT','DRAFT','DRAFT');
alter table public.health_screening_release_config enable row level security;
alter table public.health_screening_release_config force row level security;
revoke all on public.health_screening_release_config from public, anon, authenticated;

-- Atomic submission primitive. Security invoker; remains inaccessible to API roles.
-- Supplementary preview fields only. Official APSS and server-side age verification
-- must be added before activation; no clearance is issued.
create function public.submit_health_screening_draft(
 p_answers jsonb, p_questionnaire text, p_privacy text, p_safety text,
 p_participation text, p_collection boolean, p_safety_ack boolean,
 p_participation_ack boolean
) returns uuid
language plpgsql security invoker set search_path = ''
as $$
declare
 v_user uuid := auth.uid();
 v_config public.health_screening_release_config%rowtype;
 v_id uuid;
 v_key text;
begin
 if v_user is null then raise exception 'Authentication required'; end if;
 select * into v_config from public.health_screening_release_config where singleton;
 if not found or v_config.enabled is distinct from true
    or v_config.questionnaire_version = 'DRAFT'
    or v_config.privacy_version = 'DRAFT'
    or v_config.safety_version = 'DRAFT'
    or v_config.participation_version = 'DRAFT' then
   raise exception 'Screening collection disabled';
 end if;
 if p_questionnaire is distinct from v_config.questionnaire_version
    or p_privacy is distinct from v_config.privacy_version
    or p_safety is distinct from v_config.safety_version
    or p_participation is distinct from v_config.participation_version then
   raise exception 'Document versions do not match';
 end if;
 if p_collection is distinct from true or p_safety_ack is distinct from true
    or p_participation_ack is distinct from true then
   raise exception 'Required acknowledgements missing';
 end if;
 if p_answers is null or jsonb_typeof(p_answers) <> 'object'
    or octet_length(p_answers::text) > 24000 then
   raise exception 'Invalid questionnaire';
 end if;
 for v_key in select jsonb_object_keys(p_answers) loop
   if v_key not in ('age','screen','concerns','activity','conditions','medication','limitations','restrictions','sleep','stress','recovery') then
     raise exception 'Unexpected questionnaire field';
   end if;
   if jsonb_typeof(p_answers -> v_key) <> 'string' or length(p_answers ->> v_key) > 1000 then
     raise exception 'Invalid questionnaire field';
   end if;
 end loop;
 if coalesce(p_answers->>'age','') <> 'adult'
    or coalesce(p_answers->>'screen','') not in ('pending','refer','review')
    or coalesce(p_answers->>'concerns','') not in ('yes','no')
    or coalesce(p_answers->>'activity','') not in ('Sedentary','Lightly active','Moderately active','Highly active') then
    raise exception 'Incomplete supplementary questionnaire';
 end if;
 -- Hard stop until official tool submission, review, and eligibility are implemented.
 raise exception 'Official screening integration not enabled';
 -- The following transaction is intentionally unreachable in this draft.
 insert into public.client_health_screenings(user_id,questionnaire_version,privacy_notice_version,health_collection_consent,answers)
 values(v_user,p_questionnaire,p_privacy,true,p_answers) returning id into v_id;
 insert into public.client_health_consent_events(user_id,purpose,document_version,action)
 values(v_user,'health_collection',p_privacy,'accepted'),
       (v_user,'exercise_safety',p_safety,'accepted'),
       (v_user,'participation',p_participation,'accepted');
 return v_id;
end;
$$;
revoke all on function public.submit_health_screening_draft(jsonb,text,text,text,text,boolean,boolean,boolean) from public, anon, authenticated;
-- No grants, no policies, no SECURITY DEFINER, no coach reads.
-- Next: implement tested service boundary and permission/revocation functions.
commit;
