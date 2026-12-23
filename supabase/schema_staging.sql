-- Full schema for the STAGING Supabase project (no data, no Make webhook trigger on leads).
create schema if not exists private;
grant usage on schema private to authenticated;

create or replace function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_name text not null, room_type text not null,
  disclaimer_accepted boolean not null default false,
  quantities jsonb not null default '{}'::jsonb,
  category_tiers jsonb not null default '{}'::jsonb,
  category_source jsonb not null default '{}'::jsonb,
  actual_area numeric,
  floor_access jsonb not null default '{"floor": 0, "hasParking": true, "hasElevator": true}'::jsonb,
  use2026 boolean not null default true,
  procurement_items jsonb not null default '[]'::jsonb,
  checklist jsonb not null default '{}'::jsonb,
  handover_checklist jsonb not null default '{}'::jsonb,
  general_docs jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger projects_set_updated_at before update on public.projects for each row execute function public.set_updated_at();
alter table public.projects enable row level security;
create index projects_user_id_idx on public.projects(user_id);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  name text not null, phone text not null, email text, notes text,
  project_name text, project_type text, estimate_total numeric,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','contacted','closed'))
);
alter table public.leads enable row level security;
create index leads_user_id_idx on public.leads(user_id);
create index leads_project_id_idx on public.leads(project_id);

create table public.lead_admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.lead_admins enable row level security;

create table public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','premium','pro')),
  status text not null default 'active' check (status in ('active','canceled','past_due')),
  expires_at timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.subscriptions enable row level security;

create table public.price_overrides (
  item_id text primary key,
  low numeric check (low is null or low >= 0), mid numeric check (mid is null or mid >= 0), high numeric check (high is null or high >= 0),
  note text, updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);
alter table public.price_overrides enable row level security;
create table public.price_history (
  id bigint generated always as identity primary key,
  item_id text not null, low numeric, mid numeric, high numeric,
  action text not null, changed_at timestamptz not null default now(),
  changed_by uuid references auth.users(id) on delete set null
);
alter table public.price_history enable row level security;

create or replace function private.is_premium(uid uuid) returns boolean language sql stable security definer set search_path = 'public' as $$
  select exists (select 1 from public.subscriptions s where s.user_id = uid and s.plan in ('premium','pro') and s.status = 'active' and (s.expires_at is null or s.expires_at > now()));
$$;
create or replace function private.log_price_change() returns trigger language plpgsql security definer set search_path = 'public' as $$
begin
  if (tg_op = 'DELETE') then
    insert into public.price_history (item_id, low, mid, high, action, changed_by) values (old.item_id, old.low, old.mid, old.high, 'reset', auth.uid());
    return old;
  end if;
  new.updated_at := now(); new.updated_by := auth.uid();
  insert into public.price_history (item_id, low, mid, high, action, changed_by) values (new.item_id, new.low, new.mid, new.high, lower(tg_op), auth.uid());
  return new;
end $$;
create trigger price_overrides_audit_ins_upd before insert or update on public.price_overrides for each row execute function private.log_price_change();
create trigger price_overrides_audit_del before delete on public.price_overrides for each row execute function private.log_price_change();

create policy "admins can see their own row" on public.lead_admins for select to authenticated using ((select auth.uid()) = user_id);
create policy "admins can read leads" on public.leads for select to authenticated using (exists (select 1 from public.lead_admins a where a.user_id = (select auth.uid())));
create policy "admins can update leads" on public.leads for update to authenticated using (exists (select 1 from public.lead_admins a where a.user_id = (select auth.uid()))) with check (exists (select 1 from public.lead_admins a where a.user_id = (select auth.uid())));
create policy "users can submit their own leads" on public.leads for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "users read own subscription" on public.subscriptions for select to authenticated using ((select auth.uid()) = user_id);
create policy "admins read price history" on public.price_history for select to authenticated using (exists (select 1 from public.lead_admins a where a.user_id = (select auth.uid())));
create policy "signed-in users read prices" on public.price_overrides for select to authenticated using (true);
create policy "admins insert prices" on public.price_overrides for insert to authenticated with check (exists (select 1 from public.lead_admins a where a.user_id = (select auth.uid())));
create policy "admins update prices" on public.price_overrides for update to authenticated using (exists (select 1 from public.lead_admins a where a.user_id = (select auth.uid()))) with check (exists (select 1 from public.lead_admins a where a.user_id = (select auth.uid())));
create policy "admins delete prices" on public.price_overrides for delete to authenticated using (exists (select 1 from public.lead_admins a where a.user_id = (select auth.uid())));

create table public.project_members (
  project_id uuid not null references public.projects(id) on delete cascade,
  email text not null check (email = lower(email) and length(email) < 255),
  created_at timestamptz not null default now(),
  primary key (project_id, email)
);
alter table public.project_members enable row level security;
create index project_members_email_idx on public.project_members (email);
create or replace function private.is_member(pid uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.project_members m where m.project_id = pid and m.email = lower(coalesce(auth.jwt()->>'email','')));
$$;
create or replace function private.is_owner(pid uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.projects p where p.id = pid and p.user_id = (select auth.uid()));
$$;
grant execute on function private.is_premium(uuid), private.is_member(uuid), private.is_owner(uuid) to authenticated;

create policy "view own or shared projects" on public.projects for select to authenticated using ((select auth.uid()) = user_id or private.is_member(id));
create policy "update own or shared projects" on public.projects for update to authenticated using ((select auth.uid()) = user_id or private.is_member(id)) with check ((select auth.uid()) = user_id or private.is_member(id));
create policy "users can delete their own projects" on public.projects for delete to authenticated using ((select auth.uid()) = user_id);
create or replace function private.own_project_count(uid uuid) returns bigint language sql stable security definer set search_path = '' as $$
  select count(*) from public.projects p where p.user_id = uid;
$$;
grant execute on function private.own_project_count(uuid) to authenticated;
create policy "users can insert their own projects" on public.projects for insert to authenticated
  with check ((select auth.uid()) = user_id and (private.is_premium((select auth.uid())) or private.own_project_count((select auth.uid())) < 1));
create policy "owner manages members" on public.project_members for all to authenticated using (private.is_owner(project_id)) with check (private.is_owner(project_id) and private.is_premium((select auth.uid())));
create policy "member sees own membership" on public.project_members for select to authenticated using (email = lower(coalesce((select auth.jwt()->>'email'),'')));

create table public.project_snapshots (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.projects(id) on delete cascade,
  created_at timestamptz not null default now(),
  quantities jsonb not null, category_tiers jsonb, category_source jsonb, actual_area text, floor_access jsonb
);
create index project_snapshots_project_idx on public.project_snapshots (project_id, created_at desc);
alter table public.project_snapshots enable row level security;
create policy "members read snapshots" on public.project_snapshots for select to authenticated using (private.is_owner(project_id) or private.is_member(project_id));
create or replace function private.snapshot_project() returns trigger language plpgsql security definer set search_path = '' as $$
declare changed int;
begin
  if old.quantities is not null and old.quantities <> '{}'::jsonb and new.quantities is distinct from old.quantities then
    select count(*) into changed from (select k from jsonb_object_keys(old.quantities) k union select k from jsonb_object_keys(new.quantities) k) ks
    where old.quantities -> k is distinct from new.quantities -> k;
    if new.quantities = '{}'::jsonb or changed > 10
       or not exists (select 1 from public.project_snapshots s where s.project_id = old.id and s.created_at > now() - interval '10 minutes') then
      insert into public.project_snapshots (project_id, quantities, category_tiers, category_source, actual_area, floor_access)
      values (old.id, old.quantities, old.category_tiers, old.category_source, old.actual_area::text, old.floor_access);
      delete from public.project_snapshots where project_id = old.id and id not in (select id from public.project_snapshots where project_id = old.id order by created_at desc limit 30);
    end if;
  end if;
  return new;
end $$;
create trigger projects_snapshot before update on public.projects for each row execute function private.snapshot_project();

-- storage
insert into storage.buckets (id, name, public, file_size_limit) values ('project-photos','project-photos',false,5242880) on conflict (id) do update set file_size_limit = 5242880;
create or replace function private.storage_used(uid uuid) returns bigint language sql stable security definer set search_path = '' as $$
  select coalesce(sum((metadata->>'size')::bigint), 0)::bigint from storage.objects where bucket_id = 'project-photos' and (storage.foldername(name))[1] = uid::text;
$$;
create or replace function private.storage_limit(uid uuid) returns bigint language sql stable security definer set search_path = '' as $$
  select case when private.is_premium(uid) then 1073741824 else 52428800 end::bigint;
$$;
create or replace function public.my_storage_usage() returns table(used bigint, quota bigint) language sql stable security invoker set search_path = '' as $$
  select private.storage_used((select auth.uid())), private.storage_limit((select auth.uid()));
$$;
revoke execute on function public.my_storage_usage() from anon, public;
grant execute on function public.my_storage_usage() to authenticated;
create or replace function private.can_access_folder(fname text[]) returns boolean language sql stable security definer set search_path = '' as $$
  select (fname[1] = (select auth.uid())::text) or exists (select 1 from public.project_members m where m.project_id::text = fname[2] and m.email = lower(coalesce(auth.jwt()->>'email','')));
$$;
grant execute on function private.storage_used(uuid), private.storage_limit(uuid), private.can_access_folder(text[]) to authenticated;
create policy "users can view their own photos" on storage.objects for select to authenticated using (bucket_id = 'project-photos' and private.can_access_folder(storage.foldername(name)));
create policy "users can delete their own photos" on storage.objects for delete to authenticated using (bucket_id = 'project-photos' and private.can_access_folder(storage.foldername(name)));
create policy "users can upload their own photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'project-photos' and private.can_access_folder(storage.foldername(name)) and (storage.foldername(name))[1] ~ '^[0-9a-f-]{36}$'
    and private.storage_used(((storage.foldername(name))[1])::uuid) < private.storage_limit(((storage.foldername(name))[1])::uuid));
