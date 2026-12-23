-- === מנויים: חינמי / פרימיום ===
-- להריץ ב-Supabase → SQL Editor (פעם אחת).

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','premium','pro')),
  status text not null default 'active' check (status in ('active','canceled','past_due')),
  expires_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

-- משתמש יכול רק לקרוא את המנוי של עצמו. אין הרשאת כתיבה מהאפליקציה:
-- שדרוג נעשה ידנית (ראו למטה) ובהמשך על ידי webhook של הסליקה.
drop policy if exists "users read own subscription" on public.subscriptions;
create policy "users read own subscription"
  on public.subscriptions for select
  using ((select auth.uid()) = user_id);

-- פונקציית עזר: האם המשתמש בפרימיום פעיל?
create schema if not exists private;
grant usage on schema private to authenticated;

create or replace function private.is_premium(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.subscriptions s
    where s.user_id = uid
      and s.plan in ('premium','pro')
      and s.status = 'active'
      and (s.expires_at is null or s.expires_at > now())
  );
$$;
revoke all on function private.is_premium(uuid) from public, anon;
grant execute on function private.is_premium(uuid) to authenticated;

-- אכיפה בצד השרת: משתמש חינמי יכול ליצור פרויקט אחד בלבד.
drop policy if exists "users can insert their own projects" on public.projects;
create policy "users can insert their own projects"
  on public.projects for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and (
      private.is_premium((select auth.uid()))
      or (select count(*) from public.projects p where p.user_id = (select auth.uid())) < 1
    )
  );

-- === שדרוג ידני של לקוח לפרימיום (להחליף את המייל, חודש קדימה) ===
-- insert into public.subscriptions (user_id, plan, status, expires_at)
-- select id, 'premium', 'active', now() + interval '1 month'
-- from auth.users where email = 'customer@example.com'
-- on conflict (user_id) do update
--   set plan = 'premium', status = 'active',
--       expires_at = excluded.expires_at, updated_at = now();
--
-- === החזרה לחינמי ===
-- update public.subscriptions set plan = 'free' where user_id = (select id from auth.users where email = 'customer@example.com');

-- Storage quota (applied via migration storage_quota): free 50MB, premium 1GB, 5MB per file.
-- Upload policy blocks new uploads once the user's used bytes reach the limit;
-- public.my_storage_usage() feeds the usage meter in the account tab.

-- Project sharing (migration project_sharing): project_members(project_id,email); members can read/update the project and use its storage folder; owner-only delete; sharing is premium-only.

-- Version history (migration project_snapshots): trigger private.snapshot_project keeps up to 30 snapshots per project (every 10 min of changes, and always before quantities are wiped).

-- Fix (migration fix_projects_insert_recursion): insert policy counts projects via private.own_project_count to avoid "infinite recursion in policy for relation projects" (broke project creation after sharing was added).
