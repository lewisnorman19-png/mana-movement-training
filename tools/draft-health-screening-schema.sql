-- DRAFT ONLY. Do not apply to production until screening, privacy and RLS tests are approved.
-- No coach access is granted here. No existing tables or payments are changed.
begin;
create table public.client_health_screenings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  questionnaire_version text not null check (length(questionnaire_version) between 1 and 80),
  privacy_notice_version text not null check (length(privacy_notice_version) between 1 and 80),
  health_collection_consent boolean not null check (health_collection_consent is true),
  answers jsonb not null check (jsonb_typeof(answers) = 'object' and octet_length(answers::text) <= 24000),
  review_state text not null check (review_state in (
    'referral_required','professional_review_required','screening_recorded'
  )),
  submitted_at timestamptz not null default now()
);
create index client_health_screenings_owner_date_idx on public.client_health_screenings(user_id, submitted_at desc);
alter table public.client_health_screenings enable row level security;
alter table public.client_health_screenings force row level security;
revoke all on public.client_health_screenings from public, anon, authenticated, service_role;
-- Deliberately no grants or policies until the final questionnaire and notice are approved.
-- Future insert policies must bind user_id to auth.uid(); server must validate versions and derive status.
-- Future read policies must enforce ownership and separately authorised coach access.
-- No client-supplied medical clearance or coach review status is stored.
create table public.client_health_consent_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  screening_id uuid references public.client_health_screenings(id) on delete restrict,
  coach_id uuid references auth.users(id) on delete restrict,
  purpose text not null check (purpose in ('health_collection','coach_health_sharing','exercise_safety','participation')),
  document_version text not null check (length(document_version) between 1 and 80),
  action text not null check (action in ('accepted','withdrawn')),
  recorded_at timestamptz not null default now(),
  check ((purpose = 'coach_health_sharing') = (coach_id is not null)),
  check ((purpose <> 'coach_health_sharing') = (screening_id is not null))
);
create index client_health_consent_events_owner_idx on public.client_health_consent_events(user_id, purpose, recorded_at desc);
create index client_health_consent_events_screening_idx on public.client_health_consent_events(screening_id)
  where screening_id is not null;
alter table public.client_health_consent_events enable row level security;
alter table public.client_health_consent_events force row level security;
revoke all on public.client_health_consent_events from public, anon, authenticated, service_role;
-- No direct client writes: future validated submission must record consent and screening atomically.
-- Before enabling: verify assignment relationship, withdrawal behaviour, retention/deletion process,
-- authorisation matrix, current document versions, and no sensitive content in analytics or logs.
commit;
