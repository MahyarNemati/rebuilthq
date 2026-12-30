-- Rebuilth booking calendar and leads.
-- Run once in the Supabase SQL editor. Safe to run again: it never drops or alters anything
-- outside the "rebuilth" schema and the six public functions whose names start with rebuilth_.
--
-- The tables live in their own schema, which the Supabase API does not expose, with row level
-- security on and no policies. The website can only reach them through the functions below.

begin;

create schema if not exists rebuilth;
revoke all on schema rebuilth from public, anon, authenticated;

create table if not exists rebuilth.bookings (
  id          uuid primary key default gen_random_uuid(),
  starts_at   timestamptz not null,
  ends_at     timestamptz not null,
  status      text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  name        text not null check (length(name) between 1 and 120),
  email       text not null check (length(email) between 3 and 254),
  phone       text not null check (length(phone) between 7 and 40),
  business    text not null default '' check (length(business) <= 160),
  industry    text not null default '' check (length(industry) <= 40),
  notes       text not null default '' check (length(notes) <= 2000),
  timezone    text not null default '' check (length(timezone) <= 60),
  attribution jsonb not null default '{}'::jsonb check (length(attribution::text) <= 4000),
  created_at  timestamptz not null default now(),
  check (ends_at > starts_at)
);

-- The guarantee against double booking: one confirmed call per start time.
create unique index if not exists bookings_one_per_slot
  on rebuilth.bookings (starts_at) where status = 'confirmed';

create table if not exists rebuilth.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (length(name) between 1 and 120),
  email       text not null default '' check (length(email) <= 254),
  phone       text not null default '' check (length(phone) <= 40),
  business    text not null default '' check (length(business) <= 160),
  industry    text not null default '' check (length(industry) <= 40),
  message     text not null default '' check (length(message) <= 3000),
  source      text not null default '' check (length(source) <= 60),
  attribution jsonb not null default '{}'::jsonb check (length(attribution::text) <= 4000),
  created_at  timestamptz not null default now(),
  check (email <> '' or phone <> '')
);

-- Add a row here (Table Editor, schema "rebuilth") to close the calendar for a holiday or an appointment.
create table if not exists rebuilth.blocked_times (
  id        uuid primary key default gen_random_uuid(),
  starts_at timestamptz not null,
  ends_at   timestamptz not null,
  note      text not null default '',
  check (ends_at > starts_at)
);

create table if not exists rebuilth.heartbeat (
  only_row  boolean primary key default true check (only_row),
  last_ping timestamptz not null default now(),
  pings     bigint not null default 0
);

alter table rebuilth.bookings      enable row level security;
alter table rebuilth.leads         enable row level security;
alter table rebuilth.blocked_times enable row level security;
alter table rebuilth.heartbeat     enable row level security;
revoke all on all tables in schema rebuilth from public, anon, authenticated;

-- Times that cannot be booked. Returns no personal details.
create or replace function public.rebuilth_busy_times(p_from timestamptz, p_to timestamptz)
returns table (starts_at timestamptz, ends_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select b.starts_at, b.ends_at from rebuilth.bookings b
   where b.status = 'confirmed' and b.starts_at < p_to and b.ends_at > p_from
     and p_to - p_from <= interval '62 days'
  union all
  select t.starts_at, t.ends_at from rebuilth.blocked_times t
   where t.starts_at < p_to and t.ends_at > p_from
     and p_to - p_from <= interval '62 days'
$$;

-- Creates a booking and returns its id. Raises slot_taken, bad_time or too_many.
create or replace function public.rebuilth_create_booking(
  p_starts_at timestamptz, p_minutes int, p_name text, p_email text, p_phone text,
  p_business text default '', p_industry text default '', p_notes text default '',
  p_timezone text default '', p_attribution jsonb default '{}'::jsonb
) returns uuid
language plpgsql volatile security definer set search_path = '' as $$
declare
  v_id  uuid;
  v_end timestamptz;
begin
  if p_starts_at is null or p_minutes is null or p_minutes not between 15 and 120
     or p_starts_at < now() or p_starts_at > now() + interval '62 days'
     or extract(second from p_starts_at) <> 0
     or extract(minute from p_starts_at)::int % 15 <> 0 then
    raise exception 'bad_time' using errcode = 'P0001';
  end if;
  v_end := p_starts_at + make_interval(mins => p_minutes);

  -- One booking at a time, so two requests cannot both pass the checks below.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('rebuilth.bookings'));

  if (select count(*) from rebuilth.bookings b
       where lower(b.email) = lower(p_email) and b.status = 'confirmed' and b.starts_at > now()) >= 2 then
    raise exception 'too_many' using errcode = 'P0001';
  end if;

  if exists (select 1 from rebuilth.bookings b
              where b.status = 'confirmed' and b.starts_at < v_end and b.ends_at > p_starts_at)
     or exists (select 1 from rebuilth.blocked_times t
              where t.starts_at < v_end and t.ends_at > p_starts_at) then
    raise exception 'slot_taken' using errcode = 'P0001';
  end if;

  insert into rebuilth.bookings (starts_at, ends_at, name, email, phone, business, industry, notes, timezone, attribution)
  values (p_starts_at, v_end, p_name, p_email, p_phone, coalesce(p_business, ''), coalesce(p_industry, ''),
          coalesce(p_notes, ''), coalesce(p_timezone, ''), coalesce(p_attribution, '{}'::jsonb))
  returning id into v_id;
  return v_id;
exception when unique_violation then
  raise exception 'slot_taken' using errcode = 'P0001';
end $$;

-- The booking id is a random secret known only to the person who booked.
create or replace function public.rebuilth_get_booking(p_id uuid)
returns table (starts_at timestamptz, ends_at timestamptz, status text)
language sql stable security definer set search_path = '' as $$
  select b.starts_at, b.ends_at, b.status from rebuilth.bookings b where b.id = p_id
$$;

-- Returns the start time when a booking was cancelled, or null when there was nothing to cancel.
create or replace function public.rebuilth_cancel_booking(p_id uuid)
returns timestamptz
language sql volatile security definer set search_path = '' as $$
  update rebuilth.bookings b set status = 'cancelled'
   where b.id = p_id and b.status = 'confirmed' and b.starts_at > now()
  returning b.starts_at
$$;

create or replace function public.rebuilth_create_lead(
  p_name text, p_email text default '', p_phone text default '', p_business text default '',
  p_industry text default '', p_message text default '', p_source text default '',
  p_attribution jsonb default '{}'::jsonb
) returns uuid
language sql volatile security definer set search_path = '' as $$
  insert into rebuilth.leads (name, email, phone, business, industry, message, source, attribution)
  values (p_name, coalesce(p_email, ''), coalesce(p_phone, ''), coalesce(p_business, ''), coalesce(p_industry, ''),
          coalesce(p_message, ''), coalesce(p_source, ''), coalesce(p_attribution, '{}'::jsonb))
  returning id
$$;

-- Daily keep alive. Writes a row, so the project sees real database activity.
create or replace function public.rebuilth_ping()
returns timestamptz
language sql volatile security definer set search_path = '' as $$
  insert into rebuilth.heartbeat as h (only_row, last_ping, pings) values (true, now(), 1)
  on conflict (only_row) do update set last_ping = now(), pings = h.pings + 1
  returning last_ping
$$;

do $$
declare f text;
begin
  foreach f in array array[
    'public.rebuilth_busy_times(timestamptz, timestamptz)',
    'public.rebuilth_create_booking(timestamptz, int, text, text, text, text, text, text, text, jsonb)',
    'public.rebuilth_get_booking(uuid)',
    'public.rebuilth_cancel_booking(uuid)',
    'public.rebuilth_create_lead(text, text, text, text, text, text, text, jsonb)',
    'public.rebuilth_ping()'
  ] loop
    execute format('revoke all on function %s from public, authenticated', f);
    execute format('grant execute on function %s to anon, service_role', f);
  end loop;
end $$;

commit;

notify pgrst, 'reload schema';
