-- Run after setup.sql and arena.sql. Tags belong to the server, never to the uploaded save.
begin;
create table if not exists rote_private.players(
 player uuid primary key references public.rote_saves(user_id) on delete cascade,
 handle text unique not null,
 last_invite timestamptz
);
create table if not exists rote_private.friendships(
 sender uuid references rote_private.players(player) on delete cascade,
 recipient uuid references rote_private.players(player) on delete cascade,
 accepted boolean not null default false,
 created timestamptz not null default now(),
 primary key(sender,recipient), check(sender<>recipient)
);
create unique index if not exists friend_pair on rote_private.friendships(least(sender,recipient),greatest(sender,recipient));
create index if not exists friend_recipient on rote_private.friendships(recipient);
create table if not exists rote_private.presence(
 player uuid references rote_private.players(player) on delete cascade,
 device uuid, seen timestamptz not null default now(), primary key(player,device)
);
alter table rote_private.players enable row level security;
alter table rote_private.friendships enable row level security;
alter table rote_private.presence enable row level security;
revoke all on rote_private.players,rote_private.friendships,rote_private.presence from public,anon,authenticated;

create or replace function rote_private.register_player(uid uuid, nickname text) returns void
language plpgsql security definer set search_path='' as $$
declare start_at int:=floor(random()*10000); candidate text;
begin
 if nickname is null or length(nickname) not between 2 and 24 or position('#' in nickname)>0 then
  raise exception 'Invalid name';
 end if;
 if exists(select from rote_private.players where player=uid) then return;end if;
 for i in 0..9999 loop
  candidate:=normalize(nickname)||'#'||lpad(((start_at+i)%10000)::text,4,'0');
  insert into rote_private.players(player,handle) values(uid,candidate) on conflict(handle) do nothing;
  if found then return;end if;
 end loop;
 raise exception 'No free tag';
end $$;
create or replace function rote_private.add_player() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 perform rote_private.register_player(new.user_id,new.save_data#>>'{character,name}');
 return new;
end $$;
revoke all on function rote_private.register_player(uuid,text),rote_private.add_player() from public,anon,authenticated;
drop trigger if exists rote_register_player on public.rote_saves;
create trigger rote_register_player after insert on public.rote_saves for each row execute function rote_private.add_player();
select rote_private.register_player(user_id,save_data#>>'{character,name}') from public.rote_saves
 where not exists(select from rote_private.players where player=user_id);

create or replace function public.rote_friends(action text, target text, device_id uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 me uuid:=auth.uid(); other_id uuid; mine text; payload jsonb; c jsonb;
begin
 if me is null or device_id is null then raise exception 'Login required';end if;
 select handle into mine from rote_private.players where player=me;
 if to_regprocedure('rote_private.allowed(uuid,text,integer)') is not null then
  if action in ('invite','profile','accept','decline','remove') and not rote_private.allowed(me,'friends',60) then return '{"error":"slow"}';end if;
 end if;
 if mine is null then raise exception 'No character';end if;
 if action='leave' then
  delete from rote_private.presence where player=me and device=device_id;
  return '{}'::jsonb;
 end if;
 delete from rote_private.presence where player=me and seen<now()-interval '90 seconds';
 insert into rote_private.presence(player,device) values(me,device_id)
 on conflict(player,device) do update set seen=now();
 if action<>'list' then
  if action='invite' then
   update rote_private.players set last_invite=now() where player=me and (last_invite is null or last_invite<now()-interval '2 seconds');
   if not found then return jsonb_build_object('error','wait');end if;
  end if;
  select player into other_id from rote_private.players where handle=normalize(target);
  if other_id is null then return jsonb_build_object('error','missing');end if;
  if other_id=me then return jsonb_build_object('error','self');end if;
  case action
  when 'invite' then
   insert into rote_private.friendships(sender,recipient) values(me,other_id) on conflict do nothing;
   if not found then return jsonb_build_object('error','duplicate');end if;
  when 'accept' then
   update rote_private.friendships set accepted=true where sender=other_id and recipient=me and not accepted;
  when 'decline' then
   delete from rote_private.friendships where sender=other_id and recipient=me and not accepted;
  when 'cancel' then
   delete from rote_private.friendships where sender=me and recipient=other_id and not accepted;
  when 'remove' then
   delete from rote_private.friendships where accepted and ((sender=me and recipient=other_id) or (recipient=me and sender=other_id));
  when 'profile' then
   if not exists(select from rote_private.friendships where accepted and ((sender=me and recipient=other_id) or (recipient=me and sender=other_id)))
    then return jsonb_build_object('error','private');end if;
   select save_data->'character' into c from public.rote_saves where user_id=other_id;
   select coalesce(jsonb_agg(jsonb_build_object('number',season,'rating',rating,'placed',placed,
     'wins',wins,'games',games,'position',pos,'players',players) order by season desc),'[]'::jsonb)
   into payload from (select season,player,rating,placed,wins,games,
    row_number() over(partition by season order by placed desc,rating desc,stamp,player) pos,
    count(*) filter(where placed) over(partition by season) players from rote_private.scores) s where player=other_id;
   return jsonb_build_object('handle',target,'titleId',left(c#>>'{achievements,title}',32),'level',c->'level','classId',c->>'classId','gender',c->>'gender',
    'ranks',c->'ranks','equipment',c->'equipment','season',rote_private.season_no(),'history',payload);
  else raise exception 'Unknown action';
  end case;
  if not found then return jsonb_build_object('error','changed');end if;
 end if;
 select coalesce(jsonb_agg(jsonb_build_object('handle',p.handle,'titleId',case when f.accepted then left(s.save_data#>>'{character,achievements,title}',32) end,'classId',s.save_data#>>'{character,classId}',
  'gender',s.save_data#>>'{character,gender}','level',s.save_data#>'{character,level}',
  'state',case when f.accepted then 'friend' when f.sender=me then 'sent' else 'received' end,
  'online',f.accepted and exists(select from rote_private.presence a where a.player=p.player and a.seen>now()-interval '90 seconds'))
  order by f.created desc),'[]'::jsonb) into payload
 from rote_private.friendships f join rote_private.players p on p.player=case when f.sender=me then f.recipient else f.sender end
 join public.rote_saves s on s.user_id=p.player where f.sender=me or f.recipient=me;
 return jsonb_build_object('handle',mine,'people',payload);
end $$;
revoke all on function public.rote_friends(text,text,uuid) from public,anon;
grant execute on function public.rote_friends(text,text,uuid) to authenticated;
commit;
