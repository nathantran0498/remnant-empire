-- Install after time.sql and party.sql. Only the database administrator publishes.
begin;
create table if not exists rote_private.game_release(
 singleton boolean primary key default true check(singleton),
 build text not null check(build ~ '^[a-f0-9]{16}$')
);
revoke all on rote_private.game_release from public,anon,authenticated;
create or replace function public.rote_release() returns jsonb
language sql security definer volatile set search_path='' as $$
 select jsonb_build_object('build',(select build from rote_private.game_release))
$$;
revoke all on function public.rote_release() from public;
grant execute on function public.rote_release() to anon,authenticated;

create or replace function rote_private.check_build() returns trigger
language plpgsql security definer set search_path='' as $$
declare live text;
begin
 select build into live from rote_private.game_release for share;
 if live is not null and new.save_data->>'build' is distinct from live then
  raise exception 'update_required';
 end if;
 return new;
end $$;
revoke all on function rote_private.check_build() from public,anon,authenticated;
drop trigger if exists rote_build_guard on public.rote_saves;
create trigger rote_build_guard before insert or update of save_data on public.rote_saves
for each row execute function rote_private.check_build();

create or replace function rote_private.publish_build(next_build text) returns integer
language plpgsql set search_path='' as $$
declare
 s record; c jsonb; m jsonb; d jsonb; bag jsonb; items jsonb; i record; affected integer:=0;
begin
 -- Serialize publication with saves and the party RPC. Repeating a release is a no-op.
 lock table public.rote_saves in share row exclusive mode;
 lock table rote_private.game_release in exclusive mode;
 if exists(select from rote_private.game_release where build=next_build) then return 0;end if;
 insert into rote_private.game_release(build) values(next_build)
 on conflict(singleton) do update set build=excluded.build;
 for s in select user_id,save_data from public.rote_saves
  where save_data#>>'{character,ranked,current,status}' in ('active','matched')
    or save_data#>>'{character,pendingDungeon}' is not null for update
 loop
  c:=s.save_data->'character';m:=c#>'{ranked,current}';d:=c->'pendingDungeon';
  items:='{}';
  if m->>'status'='active' then
   c:=jsonb_set(c,'{relz}',to_jsonb(least(999999999999,coalesce((c->>'relz')::bigint,0)+greatest(0,(m->>'stake')::bigint))));
   items:=m->'itemUses';
  elsif d->>'room' is null or exists(
   select from rote_private.parties p where p.id::text=d->>'room'
    and p.fight::text=d->>'fight' and p.phase='battle'
  ) then items:=d->'items';end if;
  if jsonb_typeof(items)='object' then
   bag:=coalesce(c->'consumables','{}');
   for i in select * from jsonb_each_text(items) loop
    if i.value ~ '^[0-9]{1,6}$' then
     bag:=jsonb_set(bag,array[i.key],to_jsonb(least(1000000000,coalesce((bag->>i.key)::bigint,0)+i.value::int)));
    end if;
   end loop;
   c:=jsonb_set(c,'{consumables}',bag);
  end if;
  c:=(c-'pendingDungeon')#-'{ranked,current}';
  update public.rote_saves set save_data=s.save_data||jsonb_build_object('character',c,'build',next_build)
   where user_id=s.user_id;
  affected:=affected+1;
 end loop;
 update rote_private.seats set ready=false where room in
  (select id from rote_private.parties where phase='battle' or fight_check is not null);
 update rote_private.parties set phase='map',fight_check=null,commands='[]',actor=null,
  owner_id=null,deadline=null,arena=null,touched=now()
  where phase='battle' or fight_check is not null;
 return affected;
end $$;
revoke all on function rote_private.publish_build(text) from public,anon,authenticated;
commit;
