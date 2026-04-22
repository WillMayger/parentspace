create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'location_type') then
    create type public.location_type as enum ('supermarket', 'retail_park', 'other');
  end if;

  if not exists (select 1 from pg_type where typname = 'parking_status') then
    create type public.parking_status as enum ('good', 'mixed', 'bad', 'unknown');
  end if;

  if not exists (select 1 from pg_type where typname = 'verification_status') then
    create type public.verification_status as enum ('pending', 'live');
  end if;

  if not exists (select 1 from pg_type where typname = 'rating_value') then
    create type public.rating_value as enum ('fine', 'some_abuse', 'chaos');
  end if;
end
$$;

create table if not exists public.parking_locations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 60),
  subtitle text not null check (char_length(trim(subtitle)) between 2 and 40),
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  type public.location_type not null default 'supermarket',
  verification_status public.verification_status not null default 'live',
  is_user_added boolean not null default false,
  parent_score integer check (parent_score is null or parent_score between 0 and 100),
  recent_ratings integer not null default 0 check (recent_ratings >= 0),
  status public.parking_status not null default 'unknown',
  best_time text,
  worst_time text,
  trend text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.parking_ratings (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.parking_locations(id) on delete cascade,
  rating_value public.rating_value not null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists parking_locations_coordinates_idx
  on public.parking_locations (latitude, longitude);

create index if not exists parking_locations_status_idx
  on public.parking_locations (status);

create index if not exists parking_ratings_location_id_idx
  on public.parking_ratings (location_id);

create index if not exists parking_ratings_created_at_idx
  on public.parking_ratings (created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.sync_location_status()
returns trigger
language plpgsql
as $$
begin
  if new.parent_score is null then
    new.status = 'unknown';
  elsif new.parent_score >= 67 then
    new.status = 'good';
  elsif new.parent_score >= 34 then
    new.status = 'mixed';
  else
    new.status = 'bad';
  end if;

  if new.is_user_added and new.recent_ratings < 3 then
    new.verification_status = 'pending';
    new.status = 'unknown';
  elsif new.recent_ratings >= 3 and new.verification_status = 'pending' then
    new.verification_status = 'live';
  end if;

  return new;
end;
$$;

drop trigger if exists parking_locations_set_updated_at on public.parking_locations;
create trigger parking_locations_set_updated_at
before update on public.parking_locations
for each row
execute function public.set_updated_at();

drop trigger if exists parking_locations_sync_status on public.parking_locations;
create trigger parking_locations_sync_status
before insert or update of parent_score, recent_ratings, verification_status, is_user_added
on public.parking_locations
for each row
execute function public.sync_location_status();

alter table public.parking_locations enable row level security;
alter table public.parking_ratings enable row level security;

drop policy if exists "parking_locations_select_public" on public.parking_locations;
create policy "parking_locations_select_public"
on public.parking_locations
for select
to anon, authenticated
using (true);

drop policy if exists "parking_locations_insert_public" on public.parking_locations;
create policy "parking_locations_insert_public"
on public.parking_locations
for insert
to anon, authenticated
with check (true);

drop policy if exists "parking_locations_update_public" on public.parking_locations;
create policy "parking_locations_update_public"
on public.parking_locations
for update
to anon, authenticated
using (true)
with check (true);

drop policy if exists "parking_ratings_select_public" on public.parking_ratings;
create policy "parking_ratings_select_public"
on public.parking_ratings
for select
to anon, authenticated
using (true);

drop policy if exists "parking_ratings_insert_public" on public.parking_ratings;
create policy "parking_ratings_insert_public"
on public.parking_ratings
for insert
to anon, authenticated
with check (true);

insert into public.parking_locations (
  id,
  name,
  subtitle,
  latitude,
  longitude,
  type,
  verification_status,
  is_user_added,
  parent_score,
  recent_ratings,
  status,
  best_time,
  worst_time,
  trend,
  created_at
) values
  (
    '2d8af6b4-50d0-4bf8-a4b5-b4494d0c1001',
    'Tesco Extra',
    'Tovil',
    51.2606,
    0.5099,
    'supermarket',
    'live',
    false,
    31,
    18,
    'bad',
    'Early weekday mornings',
    'Saturday late morning',
    'Varies a lot',
    '2026-03-18T09:30:00.000Z'
  ),
  (
    '2d8af6b4-50d0-4bf8-a4b5-b4494d0c1002',
    'Sainsbury''s Local',
    'Loose Road',
    51.2664,
    0.5286,
    'supermarket',
    'live',
    false,
    58,
    9,
    'mixed',
    'Mid-afternoon weekdays',
    'Sunday lunch',
    'Varies a lot',
    '2026-03-15T11:10:00.000Z'
  ),
  (
    '2d8af6b4-50d0-4bf8-a4b5-b4494d0c1003',
    'Aldi',
    'Lockmeadow',
    51.2718,
    0.5137,
    'supermarket',
    'live',
    false,
    73,
    14,
    'good',
    'Early weekday mornings',
    'Saturday midday',
    'Usually consistent',
    '2026-03-12T08:15:00.000Z'
  ),
  (
    '2d8af6b4-50d0-4bf8-a4b5-b4494d0c1004',
    'Tesco Express',
    'Week Street',
    51.2766,
    0.5225,
    'supermarket',
    'live',
    false,
    46,
    7,
    'mixed',
    'Late evenings',
    'School run hours',
    'Varies a lot',
    '2026-03-11T17:45:00.000Z'
  ),
  (
    '2d8af6b4-50d0-4bf8-a4b5-b4494d0c1005',
    'Morrisons',
    'Sutton Road',
    51.2588,
    0.5387,
    'supermarket',
    'live',
    false,
    64,
    11,
    'mixed',
    'Weekday mid-mornings',
    'Friday after work',
    'Varies a lot',
    '2026-03-19T14:20:00.000Z'
  ),
  (
    '2d8af6b4-50d0-4bf8-a4b5-b4494d0c1006',
    'Tesco Superstore',
    'Grove Green',
    51.2829,
    0.5423,
    'supermarket',
    'live',
    false,
    81,
    23,
    'good',
    'Early weekday mornings',
    'Saturday late morning',
    'Usually consistent',
    '2026-03-16T10:05:00.000Z'
  ),
  (
    '2d8af6b4-50d0-4bf8-a4b5-b4494d0c1007',
    'ASDA Superstore',
    'Park Wood',
    51.2488,
    0.5474,
    'supermarket',
    'live',
    false,
    26,
    16,
    'bad',
    'Weekday mid-afternoons',
    'Weekend midday',
    'Varies a lot',
    '2026-03-14T12:50:00.000Z'
  ),
  (
    '2d8af6b4-50d0-4bf8-a4b5-b4494d0c1008',
    'Lidl',
    'Ditton',
    51.2920,
    0.4978,
    'supermarket',
    'live',
    false,
    69,
    8,
    'good',
    'Early evenings midweek',
    'Saturday afternoon',
    'Usually consistent',
    '2026-03-13T16:40:00.000Z'
  )
on conflict (id) do nothing;
