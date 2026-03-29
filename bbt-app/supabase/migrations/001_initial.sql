-- Run this in Supabase SQL Editor or via CLI migrations.
-- Basal body temperature app: tables, RLS, invite RPCs.

create extension if not exists "pgcrypto";

-- Daily log (one row per user per calendar date)
create table public.daily_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  entry_date date not null,
  temp_c numeric(4, 2),
  measured_at time,
  had_intercourse boolean not null default false,
  note text not null default '',
  updated_at timestamptz not null default now(),
  unique (user_id, entry_date)
);

create index daily_entries_user_date_idx on public.daily_entries (user_id, entry_date desc);

-- Period start days (user marks first day of period)
create table public.period_starts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  start_date date not null,
  created_at timestamptz not null default now(),
  unique (user_id, start_date)
);

create index period_starts_user_date_idx on public.period_starts (user_id, start_date desc);

-- Active share: viewer can read owner's data (RLS below)
create table public.partner_shares (
  owner_id uuid not null references auth.users (id) on delete cascade,
  viewer_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (owner_id, viewer_id),
  constraint partner_shares_no_self check (owner_id <> viewer_id)
);

-- Short-lived invite token (viewer calls accept_partner_invite)
create table public.share_invites (
  token uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  expires_at timestamptz not null,
  accepted_by uuid references auth.users (id),
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.daily_entries enable row level security;
alter table public.period_starts enable row level security;
alter table public.partner_shares enable row level security;
alter table public.share_invites enable row level security;

-- daily_entries
create policy "daily_entries_select"
  on public.daily_entries for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.partner_shares ps
      where ps.owner_id = daily_entries.user_id
        and ps.viewer_id = auth.uid()
    )
  );

create policy "daily_entries_insert"
  on public.daily_entries for insert
  with check (auth.uid() = user_id);

create policy "daily_entries_update"
  on public.daily_entries for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "daily_entries_delete"
  on public.daily_entries for delete
  using (auth.uid() = user_id);

-- period_starts
create policy "period_starts_select"
  on public.period_starts for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.partner_shares ps
      where ps.owner_id = period_starts.user_id
        and ps.viewer_id = auth.uid()
    )
  );

create policy "period_starts_insert"
  on public.period_starts for insert
  with check (auth.uid() = user_id);

create policy "period_starts_update"
  on public.period_starts for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "period_starts_delete"
  on public.period_starts for delete
  using (auth.uid() = user_id);

-- partner_shares: list + owner can revoke; inserts only via RPC
create policy "partner_shares_select"
  on public.partner_shares for select
  using (auth.uid() = owner_id or auth.uid() = viewer_id);

create policy "partner_shares_delete"
  on public.partner_shares for delete
  using (auth.uid() = owner_id);

-- share_invites: owner only
create policy "share_invites_all"
  on public.share_invites for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- Owner creates a new invite token (7 days)
create or replace function public.create_share_invite()
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  t uuid;
begin
  insert into public.share_invites (owner_id, expires_at)
  values (auth.uid(), now() + interval '7 days')
  returning token into t;
  return t;
end;
$$;

grant execute on function public.create_share_invite() to authenticated;

-- Viewer redeems token; returns owner uuid
create or replace function public.accept_partner_invite(p_token uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_owner uuid;
begin
  select si.owner_id into v_owner
  from public.share_invites si
  where si.token = p_token
    and si.accepted_by is null
    and si.expires_at > now()
  for update;

  if v_owner is null then
    raise exception 'INVALID_INVITE' using message = '招待が見つからないか、期限切れです。';
  end if;

  if v_owner = auth.uid() then
    raise exception 'SELF_INVITE' using message = '自分自身を共有先にはできません。';
  end if;

  update public.share_invites
  set accepted_by = auth.uid(), accepted_at = now()
  where token = p_token;

  insert into public.partner_shares (owner_id, viewer_id)
  values (v_owner, auth.uid())
  on conflict (owner_id, viewer_id) do nothing;

  return v_owner;
end;
$$;

grant execute on function public.accept_partner_invite(uuid) to authenticated;
