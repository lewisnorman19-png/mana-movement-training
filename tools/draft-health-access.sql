-- Isolated development only. Run after both draft health schema files.
-- No grants are added. Production access remains disabled.
begin;
create policy health_owner_read on public.client_health_screenings
 for select to authenticated using (user_id = (select auth.uid()));
create policy health_consent_owner_read on public.client_health_consent_events
 for select to authenticated using (user_id = (select auth.uid()));
create policy health_grant_owner_read on public.client_health_coach_grants
 for select to authenticated using (client_id = (select auth.uid()));
-- Coaches may inspect only their own active grant, not other coaches' permissions.
create policy health_grant_coach_read on public.client_health_coach_grants
 for select to authenticated using (
 coach_id = (select auth.uid()) and revoked_at is null
 and coalesce((select auth.jwt()->'app_metadata'->>'role'),'') = 'coach'
 and exists (select 1 from public.client_program_assignments a
 where a.client_id = client_health_coach_grants.client_id
 and a.coach_id = client_health_coach_grants.coach_id)
 );
-- Do NOT grant coach access to raw questionnaire answers.
-- A separately reviewed minimal disclosure projection will be required.
create function public.withdraw_health_coach_grant_draft(p_coach uuid)
 returns boolean language plpgsql security invoker set search_path = '' as $$
declare v_user uuid := auth.uid(); v_rows integer;
begin
 if v_user is null then raise exception 'Authentication required'; end if;
 update public.client_health_coach_grants
 set revoked_at = now()
 where client_id = v_user and coach_id = p_coach and revoked_at is null;
 get diagnostics v_rows = row_count;
 return v_rows = 1;
end;
$$;
create policy health_grant_owner_revoke on public.client_health_coach_grants
 for update to authenticated using (client_id = (select auth.uid()) and revoked_at is null)
 with check (client_id = (select auth.uid()) and revoked_at is not null);
-- Future release must restrict UPDATE to revoked_at only, with server timestamp
-- and atomic consent event; this draft deliberately has no UPDATE privileges.
revoke all on function public.withdraw_health_coach_grant_draft(uuid) from public, anon, authenticated;
-- No direct grant creation policy: requires reviewed consent version, specific
-- coach identity and current assignment validation in a trusted service.
-- Role freshness and session validity must be verified before coach disclosure.
commit;
