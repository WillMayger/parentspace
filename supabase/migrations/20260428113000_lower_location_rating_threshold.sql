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

  if new.is_user_added and new.recent_ratings < 1 then
    new.verification_status = 'pending';
    new.status = 'unknown';
  elsif new.recent_ratings >= 1 and new.verification_status = 'pending' then
    new.verification_status = 'live';
  end if;

  return new;
end;
$$;

update public.parking_locations
set
  verification_status = case
    when recent_ratings >= 1 then 'live'::public.verification_status
    else 'pending'::public.verification_status
  end,
  status = case
    when recent_ratings < 1 or parent_score is null then 'unknown'::public.parking_status
    when parent_score >= 67 then 'good'::public.parking_status
    when parent_score >= 34 then 'mixed'::public.parking_status
    else 'bad'::public.parking_status
  end
where is_user_added = true;
