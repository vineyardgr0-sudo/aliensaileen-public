-- Simplified public example only. This is not the production database schema.

create table public.example_learning_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  sample_lesson_id text not null,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, sample_lesson_id)
);

alter table public.example_learning_progress enable row level security;

revoke all on table public.example_learning_progress from anon;
grant select, insert, update, delete
  on table public.example_learning_progress to authenticated;

create policy "Users read only their own example progress"
  on public.example_learning_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users insert only their own example progress"
  on public.example_learning_progress
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users update only their own example progress"
  on public.example_learning_progress
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users delete only their own example progress"
  on public.example_learning_progress
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

