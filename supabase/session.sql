-- Install after release.sql. Each Supabase login has a stable JWT session_id across refreshes.
begin;
create table if not exists rote_private.game_sessions(
 player uuid primary key references auth.users(id) on delete cascade,
 sid uuid not null,
 build text not null,
 seen timestamptz not null
);
alter table rote_private.game_sessions enable row level security;
revoke all on rote_private.game_sessions from public,anon,authenticated;

create or replace function public.rote_session(op text, client_build text) returns boolean
language plpgsql security definer set search_path='' as $$
declare
 me uuid:=auth.uid();
 token_id uuid:=(auth.jwt()->>'session_id')::uuid;
begin
 if me is null or token_id is null then raise exception 'Login required'; end if;
 if op='leave' then
  delete from rote_private.game_sessions where player=me and sid=token_id;
  return found;
 end if;
 if not exists(select from rote_private.game_release where build=client_build) then
  raise exception 'update_required';
 end if;
 if op='claim' then
  -- The conflict check runs under the same row lock as the update.
  insert into rote_private.game_sessions as s(player,sid,build,seen)
  values(me,token_id,client_build,clock_timestamp())
  on conflict(player) do update set sid=excluded.sid,build=excluded.build,seen=clock_timestamp()
  where s.sid=excluded.sid or s.build<>excluded.build or s.seen<=clock_timestamp()-interval '90 seconds';
 elsif op='pulse' then
  update rote_private.game_sessions set seen=clock_timestamp()
  where player=me and sid=token_id and build=client_build;
 else
  raise exception 'Invalid operation';
 end if;
 return found;
end $$;
revoke all on function public.rote_session(text,text) from public,anon;
grant execute on function public.rote_session(text,text) to authenticated;

-- A suspended tab cannot overwrite progress after a different login takes over.
create or replace function rote_private.check_session() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is not null then
  update rote_private.game_sessions set seen=clock_timestamp()
  where player=new.user_id and player=auth.uid() and sid=(auth.jwt()->>'session_id')::uuid
    and build=new.save_data->>'build';
  if not found then raise exception 'session_lost'; end if;
 end if;
 return new;
end $$;
revoke all on function rote_private.check_session() from public,anon,authenticated;
drop trigger if exists rote_session_guard on public.rote_saves;
create trigger rote_session_guard before insert or update of save_data on public.rote_saves
 for each row execute function rote_private.check_session();
commit;
