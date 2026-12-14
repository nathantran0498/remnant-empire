-- Chạy một lần trong dự án Supabase mới.
begin;
create table public.rote_saves (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  save_data jsonb not null check (
    (jsonb_typeof(save_data) = 'object'
      and save_data->>'format' = 'rote-character-save'
      and save_data->>'mode' = 'normal'
      and jsonb_typeof(save_data->'character') = 'object'
      and coalesce(save_data#>>'{character,testServer}', 'false') = 'false'
      and octet_length(save_data::text) <= 5242880) is true
  ),
  revision bigint not null default 1,
  updated_at timestamptz not null default now()
);
alter table public.rote_saves enable row level security;
revoke all on public.rote_saves from public, anon, authenticated;
grant select, insert(save_data), update(save_data) on public.rote_saves to authenticated;
create policy own_read on public.rote_saves for select to authenticated
 using ((select auth.uid())=user_id);
create policy own_insert on public.rote_saves for insert to authenticated
 with check ((select auth.uid())=user_id);
create policy own_update on public.rote_saves for update to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create function public.rote_bump_revision() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.revision := old.revision + 1;
  new.updated_at := now();
  return new;
end;
$$;
revoke execute on function public.rote_bump_revision() from public,anon,authenticated;
create trigger rote_revision before update on public.rote_saves
for each row execute function public.rote_bump_revision();
commit;
