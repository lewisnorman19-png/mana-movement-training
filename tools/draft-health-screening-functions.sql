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
revoke all on public.client_health_coach_grants from public, anon, authenticated, service_role;

-- Release switch is deliberately locked. No approved documents exist yet.
create table public.health_screening_release_config (
  singleton boolean primary key default true check(singleton),
  enabled boolean not null default false,
  questionnaire_version text not null,
  privacy_version text not null,
  safety_version text not null,
  sharing_version text not null default 'DRAFT',
  participation_version text not null,
  check (length(questionnaire_version) between 1 and 80),
  check (length(privacy_version) between 1 and 80),
  check (length(safety_version) between 1 and 80),
  check (length(participation_version) between 1 and 80),
  check (length(sharing_version) between 1 and 80),
  check (not enabled or 'DRAFT' not in (
    questionnaire_version, privacy_version, safety_version, participation_version, sharing_version
  ))
);
insert into public.health_screening_release_config
(singleton,enabled,questionnaire_version,privacy_version,safety_version,participation_version)
values(true,false,'DRAFT','DRAFT','DRAFT','DRAFT');
alter table public.health_screening_release_config enable row level security;
alter table public.health_screening_release_config force row level security;
revoke all on public.health_screening_release_config from public, anon, authenticated, service_role;

-- Privileged operations stay outside the exposed public schema. This draft
-- grants neither schema usage nor execution to any API role.
create schema mana_health_private;
revoke all on schema mana_health_private from public, anon, authenticated, service_role;
alter default privileges in schema mana_health_private revoke execute on functions from public;

create function mana_health_private.active_user()
returns uuid language sql stable security definer set search_path = ''
as $$
  select s.user_id
  from auth.sessions s
  join auth.users u on u.id = s.user_id
  where s.user_id = auth.uid()
    and s.id = case when auth.jwt()->>'session_id' ~* '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$'
      then (auth.jwt()->>'session_id')::uuid end
    and (s.not_after is null or s.not_after > statement_timestamp())
    and (u.banned_until is null or u.banned_until <= statement_timestamp())
    and u.is_anonymous is false
$$;

create function mana_health_private.submit(
  p_answers jsonb, p_versions jsonb,
  p_collection boolean, p_safety boolean, p_participation boolean
) returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid := mana_health_private.active_user();
  v_config public.health_screening_release_config%rowtype;
  v_dob date;
  v_id uuid;
  v_responses jsonb;
  v_status text;
begin
  if v_user is null then raise exception 'Authentication required' using errcode = '42501'; end if;
  select * into v_config from public.health_screening_release_config where singleton for share;
  if not found or not v_config.enabled then
    raise exception 'Screening collection disabled' using errcode = '55000';
  end if;
  if p_versions is distinct from jsonb_build_object(
    'questionnaire',v_config.questionnaire_version,'privacy',v_config.privacy_version,
    'safety',v_config.safety_version,'participation',v_config.participation_version
  ) then raise exception 'Document versions do not match' using errcode = '22023'; end if;
  if (p_collection and p_safety and p_participation) is distinct from true then
    raise exception 'Required acknowledgements missing' using errcode = '22023';
  end if;

  -- Profile DOB is self-reported. It routes the questionnaire and provides
  -- no proof of identity, age verification, or professional clearance.
  begin
    select case when details->>'dob' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
      then (details->>'dob')::date end into v_dob
    from public.client_extended_profiles where user_id = v_user;
  exception when datetime_field_overflow or invalid_datetime_format then
    v_dob := null;
  end;
  if v_dob is null or v_dob > (current_date - interval '18 years')::date
    or v_dob < (current_date - interval '125 years')::date then
    raise exception 'Adult screening requires an eligible profile date of birth' using errcode = '22023';
  end if;

  -- Minimal structured development payload. The official tool stays linked
  -- separately. Supplementary medical free text is deliberately excluded.
  if jsonb_typeof(p_answers) is distinct from 'object'
    or octet_length(p_answers::text) > 512
    or (p_answers - array['stage1','supplementary_concerns','activity_minutes']) <> '{}'::jsonb
    or jsonb_typeof(p_answers->'supplementary_concerns') is distinct from 'boolean' then
    raise exception 'Invalid screening answers' using errcode = '22023';
  end if;
  v_responses := p_answers->'stage1';
  if jsonb_typeof(v_responses) is distinct from 'array' then
    raise exception 'Invalid Stage 1 answers' using errcode = '22023';
  end if;
  if jsonb_array_length(v_responses) <> 6 or exists (
    select from jsonb_array_elements(v_responses) a where jsonb_typeof(a) <> 'boolean'
  ) then raise exception 'Invalid Stage 1 answers' using errcode = '22023'; end if;
  if p_answers ? 'activity_minutes' and (
    jsonb_typeof(p_answers->'activity_minutes') <> 'number'
    or p_answers->>'activity_minutes' !~ '^[0-9]{1,5}$'
  ) then raise exception 'Invalid activity minutes' using errcode = '22023'; end if;
  if (p_answers->>'activity_minutes')::integer > 20160 then
    raise exception 'Invalid activity minutes' using errcode = '22023';
  end if;
  if not (v_responses @> '[true]') and not (p_answers ? 'activity_minutes') then
    raise exception 'Activity response required' using errcode = '22023';
  end if;

  v_status := case
    when v_responses @> '[true]' then 'referral_required'
    when p_answers->'supplementary_concerns' = 'true'::jsonb then 'professional_review_required'
    else 'screening_recorded'
  end;
  insert into public.client_health_screenings(
    user_id,questionnaire_version,privacy_notice_version,health_collection_consent,answers,review_state
  ) values(v_user,v_config.questionnaire_version,v_config.privacy_version,true,p_answers,v_status)
    returning id into v_id;
  insert into public.client_health_consent_events(user_id,screening_id,purpose,document_version,action)
  values(v_user,v_id,'health_collection',v_config.privacy_version,'accepted'),
        (v_user,v_id,'exercise_safety',v_config.safety_version,'accepted'),
        (v_user,v_id,'participation',v_config.participation_version,'accepted');
  return v_id;
end;
$$;

revoke all on all functions in schema mana_health_private from public, anon, authenticated, service_role;
commit;
