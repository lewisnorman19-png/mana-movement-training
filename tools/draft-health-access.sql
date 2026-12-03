-- Isolated development only. Run after both draft health schema files.
begin;

create function mana_health_private.own_screenings()
returns table(id uuid, answers jsonb, review_state text, questionnaire_version text, submitted_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select s.id, s.answers, s.review_state, s.questionnaire_version, s.submitted_at
  from public.client_health_screenings s
  where s.user_id = (select mana_health_private.active_user())
  order by s.submitted_at desc, s.id desc
$$;

create function mana_health_private.verified_assignment(p_client uuid, p_coach uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select from auth.users u
    join public.client_program_assignments a on a.coach_id = u.id
    join public.profiles p on p.id = u.id
    where u.id = p_coach and a.client_id = p_client
      and a.status = 'active'
      and u.raw_app_meta_data->>'role' = 'coach' and p.role::text = 'coach'
      and u.is_anonymous is false
      and (u.banned_until is null or u.banned_until <= statement_timestamp())
  )
$$;

create function mana_health_private.set_coach_permission(
  p_coach uuid, p_allow boolean, p_document_version text default null
) returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid := mana_health_private.active_user();
  v_config public.health_screening_release_config%rowtype;
  v_version text;
begin
  if v_user is null then raise exception 'Authentication required' using errcode = '42501'; end if;
  if p_allow is null or p_coach is null or p_coach = v_user then
    raise exception 'Invalid permission request' using errcode = '22023';
  end if;
  if p_allow then
    select * into v_config from public.health_screening_release_config where singleton for share;
    if not found or not v_config.enabled or v_config.sharing_version = 'DRAFT'
      or p_document_version is distinct from v_config.sharing_version
      or not mana_health_private.verified_assignment(v_user,p_coach) then
      raise exception 'Permission unavailable' using errcode = '42501';
    end if;
    insert into public.client_health_coach_grants as g(client_id,coach_id,document_version,granted_at)
    values(v_user,p_coach,v_config.sharing_version,clock_timestamp())
    on conflict (client_id,coach_id) do update
      set document_version = excluded.document_version,
          granted_at = clock_timestamp(), revoked_at = null
      where g.revoked_at is not null or g.document_version <> excluded.document_version
    returning document_version into v_version;
  else
    update public.client_health_coach_grants
    set revoked_at = clock_timestamp()
    where client_id = v_user and coach_id = p_coach and revoked_at is null
    returning document_version into v_version;
  end if;
  if v_version is null then return false; end if;
  insert into public.client_health_consent_events(user_id,coach_id,purpose,document_version,action)
  values(v_user,p_coach,'coach_health_sharing',v_version,case when p_allow then 'accepted' else 'withdrawn' end);
  return true;
end;
$$;

create function mana_health_private.coach_screening_state(p_client uuid)
returns text language sql stable security definer set search_path = ''
as $$
  select s.review_state
  from public.client_health_screenings s
  join public.client_health_coach_grants g on g.client_id = s.user_id
  join public.health_screening_release_config c on c.singleton and c.enabled
  where s.user_id = p_client and g.revoked_at is null
    and c.sharing_version <> 'DRAFT' and g.document_version = c.sharing_version
    and s.questionnaire_version = c.questionnaire_version
    and s.privacy_notice_version = c.privacy_version
    and exists (
      select from public.client_health_consent_events e
      where e.screening_id = s.id and e.purpose = 'exercise_safety'
        and e.document_version = c.safety_version and e.action = 'accepted'
    )
    and exists (
      select from public.client_health_consent_events e
      where e.screening_id = s.id and e.purpose = 'participation'
        and e.document_version = c.participation_version and e.action = 'accepted'
    )
    and g.coach_id = (select mana_health_private.active_user())
    and mana_health_private.verified_assignment(p_client,g.coach_id)
  order by s.submitted_at desc, s.id desc
  limit 1
$$;

revoke all on all functions in schema mana_health_private from public, anon, authenticated, service_role;
commit;
