-- "שיפוץ בקלות" — דשבורד לידים למנהלת (שמרית)
-- מריצים פעם אחת ב-SQL Editor של Supabase, אחרי leads.sql.

-- 1. סטטוס טיפול בליד
alter table public.leads
  add column if not exists status text not null default 'new'
  check (status in ('new', 'contacted', 'closed'));

-- 2. רשימת מנהלים (לפי מזהה משתמש, לא לפי אימייל — כדי שאף אחד לא יוכל
--    "להתחזות" למנהלת בהרשמה עם אותו אימייל)
create table if not exists public.lead_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.lead_admins enable row level security;

create policy "admins can see their own row"
  on public.lead_admins for select
  using (auth.uid() = user_id);

-- 3. מנהלים יכולים לקרוא ולעדכן סטטוס של לידים
create policy "admins can read leads"
  on public.leads for select
  using (exists (select 1 from public.lead_admins a where a.user_id = auth.uid()));

create policy "admins can update leads"
  on public.leads for update
  using (exists (select 1 from public.lead_admins a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.lead_admins a where a.user_id = auth.uid()));

-- 4. הוספת המנהלת. היא חייבת להירשם קודם באפליקציה עם האימייל הזה.
insert into public.lead_admins (user_id)
select id from auth.users where email = 'shimrit.och@gmail.com'
on conflict do nothing;

-- (אופציונלי) להוסיף גם את יניב:
-- insert into public.lead_admins (user_id)
-- select id from auth.users where email = 'yanivo626@gmail.com'
-- on conflict do nothing;
