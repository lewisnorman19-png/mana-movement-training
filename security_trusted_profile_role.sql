begin;

-- Preserve profile creation for new clients and server-provisioned coaches.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role, program_start_date)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'name', ''),
    case when new.raw_app_meta_data ->> 'role' = 'coach' then 'coach' else 'client' end,
    nullif(new.raw_user_meta_data ->> 'start_date', '')::date
  );

  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

commit;
