create table public.mana_test_subscriptions (
  stripe_subscription_id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null check (plan in ('mana28', 'self', 'support', 'coaching')),
  status text not null,
  current_period_end timestamptz not null,
  observed_at timestamptz not null
);

create index mana_test_subscriptions_user_id_idx
  on public.mana_test_subscriptions (user_id);

alter table public.mana_test_subscriptions enable row level security;
revoke all on public.mana_test_subscriptions from public, anon, authenticated;
grant select, insert, update on public.mana_test_subscriptions to service_role;

create function public.record_mana_test_subscription(
  subscription_id text,
  account_id uuid,
  membership_plan text,
  membership_status text,
  period_end timestamptz,
  snapshot_time timestamptz
) returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.mana_test_subscriptions as existing
    (stripe_subscription_id, user_id, plan, status, current_period_end, observed_at)
  values (subscription_id, account_id, membership_plan, membership_status, period_end, snapshot_time)
  on conflict (stripe_subscription_id) do update
    set status = excluded.status,
        current_period_end = excluded.current_period_end,
        observed_at = excluded.observed_at
    where existing.user_id = excluded.user_id
      and existing.plan = excluded.plan
      and existing.observed_at <= excluded.observed_at;
$$;

revoke execute on function public.record_mana_test_subscription(
  text, uuid, text, text, timestamptz, timestamptz
) from public, anon, authenticated;
grant execute on function public.record_mana_test_subscription(
  text, uuid, text, text, timestamptz, timestamptz
) to service_role;
