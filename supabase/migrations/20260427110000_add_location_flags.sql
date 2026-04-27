do $$
begin
  if not exists (select 1 from pg_type where typname = 'location_flag_reason') then
    create type public.location_flag_reason as enum ('wrong_location', 'no_parent_parking');
  end if;
end
$$;

create table if not exists public.parking_location_flags (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.parking_locations(id) on delete cascade,
  reason public.location_flag_reason not null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists parking_location_flags_location_id_idx
  on public.parking_location_flags (location_id);

create index if not exists parking_location_flags_reason_idx
  on public.parking_location_flags (reason);

create index if not exists parking_location_flags_location_reason_idx
  on public.parking_location_flags (location_id, reason);

create or replace view public.parking_location_flag_totals as
select
  location_id,
  reason,
  count(*)::int as flag_count
from public.parking_location_flags
group by location_id, reason;

alter table public.parking_location_flags enable row level security;

drop policy if exists "parking_location_flags_select_public" on public.parking_location_flags;
create policy "parking_location_flags_select_public"
on public.parking_location_flags
for select
to anon, authenticated
using (true);

drop policy if exists "parking_location_flags_insert_public" on public.parking_location_flags;
create policy "parking_location_flags_insert_public"
on public.parking_location_flags
for insert
to anon, authenticated
with check (true);
