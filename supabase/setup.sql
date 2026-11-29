-- Stillword Together — initial secure sync schema
-- Run once in Supabase > SQL Editor. No passwords or secret keys are required.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.stillword_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Study partner' check (char_length(display_name) between 1 and 60),
  updated_at timestamptz not null default now()
);
create table if not exists public.stillword_pairs (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references auth.users(id) on delete cascade,
  user_b uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint stillword_distinct_members check (user_a <> user_b),
  constraint stillword_pair_unique unique(user_a,user_b)
);
create index if not exists stillword_pairs_a_idx on public.stillword_pairs(user_a);
create index if not exists stillword_pairs_b_idx on public.stillword_pairs(user_b);

create table if not exists public.stillword_invites (
  id uuid primary key default gen_random_uuid(),
  creator uuid not null references auth.users(id) on delete cascade,
  code_hash text not null unique,
  expires_at timestamptz not null,
  claimed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists stillword_invites_creator_idx on public.stillword_invites(creator);

create table if not exists public.stillword_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_key text not null check (char_length(item_key) between 1 and 150),
  category text not null check (category in ('chapter','lesson','starter')),
  reference text not null check (char_length(reference) <= 180),
  completed boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key(user_id,item_key)
);
create index if not exists stillword_activity_recent_idx on public.stillword_activity(user_id,updated_at desc);

create table if not exists public.stillword_takeaways (
  pair_id uuid not null references public.stillword_pairs(id) on delete cascade,
  lesson_date date not null,
  takeaway text not null check (char_length(takeaway) between 1 and 4000),
  updated_by uuid not null references auth.users(id),
  updated_at timestamptz not null default now(),
  primary key(pair_id,lesson_date)
);

alter table public.stillword_profiles enable row level security;
alter table public.stillword_pairs enable row level security;
alter table public.stillword_invites enable row level security;
alter table public.stillword_activity enable row level security;
alter table public.stillword_takeaways enable row level security;

revoke all on public.stillword_profiles, public.stillword_pairs, public.stillword_invites,
 public.stillword_activity, public.stillword_takeaways from anon, authenticated;
grant select, insert, update on public.stillword_profiles to authenticated;
grant select on public.stillword_pairs to authenticated;
grant select, insert, update on public.stillword_activity to authenticated;
grant select, insert, update on public.stillword_takeaways to authenticated;
-- Invite records are accessed only through narrowly scoped RPC functions.

-- Internal membership check. Deliberately NOT exposed by Data API.
create schema if not exists private;
revoke all on schema private from public;
create or replace function private.stillword_are_paired(a uuid, b uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.stillword_pairs
    where (user_a = a and user_b = b) or (user_b = a and user_a = b)
  )
$$;
revoke all on function private.stillword_are_paired(uuid,uuid) from public;
grant usage on schema private to authenticated;
grant execute on function private.stillword_are_paired(uuid,uuid) to authenticated;

create policy "profile owner inserts" on public.stillword_profiles for insert to authenticated
with check(user_id = (select auth.uid()));
create policy "profiles visible to self or partner" on public.stillword_profiles for select to authenticated
using(user_id = (select auth.uid()) or private.stillword_are_paired((select auth.uid()),user_id));
create policy "profile owner updates" on public.stillword_profiles for update to authenticated
using(user_id = (select auth.uid())) with check(user_id = (select auth.uid()));

create policy "pair members can view" on public.stillword_pairs for select to authenticated
using(user_a = (select auth.uid()) or user_b = (select auth.uid()));

create policy "activity self or paired read" on public.stillword_activity for select to authenticated
using(user_id = (select auth.uid()) or private.stillword_are_paired((select auth.uid()),user_id));
create policy "activity owner inserts" on public.stillword_activity for insert to authenticated
with check(user_id = (select auth.uid()));
create policy "activity owner updates" on public.stillword_activity for update to authenticated
using(user_id = (select auth.uid())) with check(user_id = (select auth.uid()));

create policy "takeaway pair reads" on public.stillword_takeaways for select to authenticated
using(exists(select 1 from public.stillword_pairs p where p.id=pair_id and
(p.user_a=(select auth.uid()) or p.user_b=(select auth.uid()))));
create policy "takeaway pair inserts" on public.stillword_takeaways for insert to authenticated
with check(updated_by=(select auth.uid()) and exists(select 1 from public.stillword_pairs p
where p.id=pair_id and (p.user_a=(select auth.uid()) or p.user_b=(select auth.uid()))));
create policy "takeaway pair updates" on public.stillword_takeaways for update to authenticated
using(exists(select 1 from public.stillword_pairs p where p.id=pair_id and
(p.user_a=(select auth.uid()) or p.user_b=(select auth.uid()))))
with check(updated_by=(select auth.uid()) and exists(select 1 from public.stillword_pairs p
where p.id=pair_id and (p.user_a=(select auth.uid()) or p.user_b=(select auth.uid()))));

-- Generate a 128-bit, short-lived one-time invite code. Only code hash is stored.
create or replace function public.stillword_create_invite()
returns text language plpgsql security definer set search_path = ''
as $$
declare me uuid := auth.uid(); token text;
begin
 if me is null then raise exception 'Please sign in'; end if;
 if exists(select 1 from public.stillword_pairs where user_a=me or user_b=me) then
   raise exception 'You are already paired'; end if;
 delete from public.stillword_invites where creator=me;
 token := encode(extensions.gen_random_bytes(16),'hex');
 insert into public.stillword_invites(creator,code_hash,expires_at)
 values(me,encode(extensions.digest(token,'sha256'),'hex'),now()+interval '24 hours');
 return token;
end;
$$;

create or replace function public.stillword_accept_invite(invite_code text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare me uuid := auth.uid(); owner_id uuid; pair_id uuid;
begin
 if me is null then raise exception 'Please sign in'; end if;
 if invite_code is null or invite_code !~ '^[0-9a-f]{32}$' then raise exception 'Invalid invitation code'; end if;
 -- Serialize pairing to prevent simultaneous conflicting invitations.
 perform pg_advisory_xact_lock(56212026);
 if exists(select 1 from public.stillword_pairs where user_a=me or user_b=me) then
   raise exception 'You are already paired'; end if;
 select creator into owner_id from public.stillword_invites
 where code_hash=encode(extensions.digest(invite_code,'sha256'),'hex')
 and claimed_at is null and expires_at > now() for update;
 if owner_id is null then raise exception 'Invitation expired or invalid'; end if;
 if owner_id=me then raise exception 'You cannot pair with yourself'; end if;
 if exists(select 1 from public.stillword_pairs where user_a=owner_id or user_b=owner_id) then
   raise exception 'Partner is already paired'; end if;
 insert into public.stillword_pairs(user_a,user_b)
 values(least(me,owner_id),greatest(me,owner_id)) returning id into pair_id;
 update public.stillword_invites set claimed_at=now() where creator=owner_id;
 return pair_id;
end;
$$;
revoke all on function public.stillword_create_invite() from public;
revoke all on function public.stillword_accept_invite(text) from public;
grant execute on function public.stillword_create_invite() to authenticated;
grant execute on function public.stillword_accept_invite(text) to authenticated;

-- Pair removal is intentional, requiring either authenticated member.
create or replace function public.stillword_leave_pair()
returns void language plpgsql security definer set search_path = ''
as $$
declare me uuid := auth.uid();
begin
 if me is null then raise exception 'Please sign in'; end if;
 delete from public.stillword_pairs where user_a=me or user_b=me;
end;
$$;
revoke all on function public.stillword_leave_pair() from public;
grant execute on function public.stillword_leave_pair() to authenticated;
