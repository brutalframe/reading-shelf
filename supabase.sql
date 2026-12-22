create table public.reading_docs (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (char_length(id) between 1 and 80),
  data jsonb check (data is null or pg_column_size(data) < 1000000),
  deleted boolean not null default false,
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, id)
);
create index reading_docs_by_time on public.reading_docs (user_id, updated_at, id);

create function public.reading_docs_touch() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end $$;
revoke all on function public.reading_docs_touch() from public, anon, authenticated;
create trigger reading_docs_touch before insert or update on public.reading_docs
  for each row execute function public.reading_docs_touch();

alter table public.reading_docs enable row level security;
revoke all on public.reading_docs from anon, authenticated;
grant select, insert, update on public.reading_docs to authenticated;
create policy "read own" on public.reading_docs for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own" on public.reading_docs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "change own" on public.reading_docs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
