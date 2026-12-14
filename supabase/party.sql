-- Chạy sau friends.sql. Không cần bật publication hay cấp quyền đọc bảng.
begin;
create or replace function rote_private.limit_friends() returns trigger language plpgsql security definer set search_path='' as $$
declare u uuid;
begin
 if new.accepted and (tg_op='INSERT' or not old.accepted) then
  for u in select id from unnest(array[new.sender,new.recipient]) id order by id loop
   perform pg_advisory_xact_lock(hashtextextended(u::text,17));
   if (select count(*) from rote_private.friendships where accepted and u in(sender,recipient))>=30 then
    raise exception 'friend_limit';
   end if;
  end loop;
 end if;
 return new;
end $$;
drop trigger if exists limit_friends on rote_private.friendships;
create trigger limit_friends before insert or update of accepted on rote_private.friendships for each row execute function rote_private.limit_friends();

create table if not exists rote_private.locations(
 player uuid primary key references rote_private.players on delete cascade,
 zone text,x real,y real,fighting boolean,seen timestamptz not null default now());
create table if not exists rote_private.parties(
 id uuid primary key default gen_random_uuid(),leader uuid references rote_private.players on delete cascade,
 phase text not null default 'lobby',seed int not null default (1+floor(random()*2000000000)),
 stage int not null default 0, fight int not null default 0, arena text,
 owner_id uuid, actor text, deadline timestamptz, commands jsonb not null default '[]',
 touched timestamptz not null default now());
alter table rote_private.parties add column if not exists party_size int;
alter table rote_private.parties add column if not exists dungeon_level int;
create table if not exists rote_private.seats(
 player uuid primary key references rote_private.players on delete cascade,
 room uuid not null references rote_private.parties on delete cascade,
 team jsonb not null,ready boolean not null default false,joined timestamptz default clock_timestamp());
create index if not exists seats_room on rote_private.seats(room);
create table if not exists rote_private.invites(
 guest uuid references rote_private.players on delete cascade,room uuid references rote_private.parties on delete cascade,
 expires timestamptz not null default now()+interval '90 seconds',primary key(guest,room));
alter table rote_private.locations enable row level security;
alter table rote_private.parties enable row level security;
alter table rote_private.seats enable row level security;
alter table rote_private.invites enable row level security;
revoke all on rote_private.locations,rote_private.parties,rote_private.seats,rote_private.invites from public,anon,authenticated;

create or replace function public.rote_party(op text, payload jsonb) returns jsonb
language plpgsql security definer set search_path=pg_catalog,rote_private as $$
<<party_api>>
declare
 me uuid:=auth.uid(); rid uuid; who uuid; nick text; r parties%rowtype;
 c jsonb; member_id text; member jsonb; team jsonb; neighbors jsonb; invitations jsonb; result jsonb;
 x1 real:=(payload->>'x')::real; y1 real:=(payload->>'y')::real; z text:=left(payload->>'zone',48);
 n int; ver int; cmd jsonb:=payload->'cmd'; controller uuid;
begin
 select handle into nick from players where player=me;
 if nick is null then raise exception 'Login required';end if;
 if x1 between 0 and 200 and y1 between 0 and 200 and z ~ '^[a-z0-9-]+$' then
  insert into locations values(me,z,x1,y1,coalesce((payload->>'battle')::boolean,false),now())
   on conflict(player) do update set zone=z,x=x1,y=y1,fighting=excluded.fighting,seen=now();
 end if;
 select room into rid from seats where player=me;
 if op='join' and rid is null then rid:=(payload->>'room')::uuid;end if;
 if rid is not null then
  select * into r from parties where id=rid for update;
  if r.touched<now()-interval '30 minutes' then delete from parties where id=rid;rid:=null;end if;
 end if;
 if op in ('create','join','ready','edit') then
  select save_data->'character' into c from public.rote_saves where user_id=me;
  if coalesce((c->>'level')::int,0) not between 30 and 105 or c#>>'{world,zoneId}'='lake-tomb' or c#>>'{ranked,current,status}'='active' then return '{"error":"level"}';end if;
  member_id:=c#>>'{companions,activeId}';member:=c#>'{companions,roster}'->member_id;
 team:=jsonb_build_object('name',left(c->>'name',24),'gender',c->>'gender','classId',c->>'classId',
 'level',c->'level','ranks',c->'ranks','loadout',c->'loadout','equipment',c->'equipment',
 'companion',case when member->>'unlocked'='true' then jsonb_build_object('id',member_id,
 'level',member->'level','ranks',member->'ranks','basicRank',member->'basicRank',
 'loadout',member->'loadout','gearRanks',member->'gearRanks') end);
  team:=team||jsonb_build_object('itemLoadout',c->'itemLoadout');
  if octet_length(team::text)>30000 then return '{"error":"build"}';end if;
 end if;
 if op='create' then
  delete from invites where expires<now();
  delete from parties where touched<now()-interval '30 minutes';
  if rid is not null then return '{"error":"busy"}';end if;
  insert into parties(leader) values(me) returning id into rid;
  insert into seats(player,room,team) values(me,rid,team);
  delete from invites where guest=me;
 elsif op='decline' then delete from invites where guest=me and room=(payload->>'room')::uuid;
 elsif op='join' then
  if r.phase is distinct from 'lobby' or rid is null or not exists(select from invites where guest=me and room=rid and expires>now())
   or not exists(select from friendships where accepted and me in(sender,recipient) and r.leader in(sender,recipient)) then return '{"error":"expired"}';end if;
  if (select count(*) from seats where room=rid)>=5 then return '{"error":"full"}';end if;
  insert into seats(player,room,team) values(me,rid,team);
  delete from invites where guest=me;
 elsif op<>'sync' then
  if rid is null or rid::text is distinct from payload->>'room' then return '{"error":"changed"}';end if;
  select count(*) into n from seats where room=rid;
  select player into who from players where handle=payload->>'target';
  if op='leave' then
   if r.stage=7 and n>1 then
    delete from seats where player=me;
    if r.leader=me then
     update parties set leader=(select player from seats where room=rid order by joined limit 1) where id=rid;
    end if;
   elsif r.leader=me or not exists(select from locations where player=r.leader and seen>now()-interval '90 seconds') then delete from parties where id=rid;
   elsif r.phase='lobby' or r.stage=7 then delete from seats where player=me;
   else return '{"error":"running"}';end if;
   rid:=null;
  elsif r.phase='lobby' then
   if op='invite' and me=r.leader then
    if n>=5 then return '{"error":"full"}';end if;
    if not exists(select from friendships where accepted and me in(sender,recipient) and who in(sender,recipient))
      or not exists(select from locations where player=who and seen>now()-interval '15 seconds' and not fighting and zone<>'lake-tomb')
      or exists(select from seats where player=who) then return '{"error":"busy"}';end if;
    if (select (save_data#>>'{character,level}')::int from public.rote_saves where user_id=who)<30 then return '{"error":"level"}';end if;
    insert into invites(guest,room) values(who,rid) on conflict(guest,room) do update set expires=excluded.expires;
   elsif op in ('ready','edit') then
    update seats set ready=op='ready',team=party_api.team where player=me;
   elsif op='start' and r.leader=me then
    if n<2 or exists(select from seats s left join locations l using(player) where room=rid and
       (not ready or l.seen is null or l.seen<now()-interval '15 seconds' or l.fighting or l.zone='lake-tomb')) then return '{"error":"ready"}';end if;
    update parties set phase='map',party_size=n,
     dungeon_level=(select max((s.team->>'level')::int) from seats s where s.room=rid) where id=rid;
    delete from invites where room=rid;
   else return '{"error":"changed"}';end if;
  elsif op='fight' and me=r.leader and r.phase='map' and r.stage<7 and r.stage=(payload->>'stage')::int and r.fight=(payload->>'fight')::int then
   update parties set phase='battle',fight=fight+1,arena=left(payload->>'arena',64),commands='[]',owner_id=null,actor=null,deadline=null where id=rid;
  elsif r.phase='battle' then
   ver:=jsonb_array_length(r.commands);
   if (payload->>'fight')::int is distinct from r.fight or (payload->>'ver')::int is distinct from ver then return '{"error":"changed"}';end if;
   select s.player into controller from seats s join locations l using(player) where room=rid and l.seen>now()-interval '12 seconds'
    order by (s.player=r.leader) desc,joined limit 1;
   if op='turn' and me=controller and (r.owner_id is null or (payload->>'previous')=r.actor) and exists(select from seats where room=rid and player=who) and payload->>'actor' is distinct from r.actor then
    update parties set owner_id=who,actor=left(payload->>'actor',120),deadline=now()+interval '45 seconds' where id=rid;
   elsif op='finish' and me=controller and (payload->>'win')::boolean is not null then
    update parties set phase='map',stage=stage+(payload->>'win')::boolean::int,owner_id=null,actor=null,deadline=null where id=rid;
   elsif op='play' and r.actor=payload->>'actor' and jsonb_typeof(cmd)='object' and octet_length(cmd::text)<2048 and
    ((r.owner_id=me and now()<r.deadline and cmd->>'type' in ('cast','end')) or
     (me=controller and cmd->>'type'='auto' and (now()>=r.deadline or not exists(select from locations where player=r.owner_id and seen>now()-interval '12 seconds')))) then
     update parties set commands=commands||jsonb_build_array(cmd||jsonb_build_object('actor',r.actor)),
       owner_id=case when cmd->>'type'='cast' then owner_id end where id=rid;
   else return '{"error":"changed"}';end if;
  else return '{"error":"changed"}';end if;
 end if;
 if rid is not null then
  update parties set touched=now() where id=rid returning * into r;
  select s.player into controller from seats s join locations l using(player) where room=rid and l.seen>now()-interval '12 seconds'
    order by (s.player=r.leader) desc,joined limit 1;
  ver:=jsonb_array_length(r.commands);
  result:=jsonb_build_object('id',rid,'leader',r.leader=me,'abandoned',not exists(select from locations where player=r.leader and seen>now()-interval '90 seconds'),'control',controller=me,'phase',r.phase,'seed',r.seed,'stage',r.stage,
   'size',r.party_size,'level',r.dungeon_level,'fight',r.fight,'arena',r.arena,'actor',r.actor,'mine',r.owner_id=me,'seconds',ceil(extract(epoch from r.deadline-now())),
   'absent',not exists(select from locations where player=r.owner_id and seen>now()-interval '12 seconds'),
   'ver',ver,'commands',case when r.fight is distinct from (payload->>'known')::int or ver is distinct from (payload->>'count')::int then r.commands end,
   'members',(select jsonb_agg(jsonb_build_object('handle',p.handle,'team',s.team,'ready',s.ready,'self',s.player=me,
      'online',l.seen>now()-interval '12 seconds','x',l.x,'y',l.y,'zone',l.zone) order by (s.player=r.leader) desc,s.joined,p.handle)
     from seats s join players p using(player) left join locations l using(player) where s.room=rid));
 end if;
 select jsonb_agg(jsonb_build_object('id',i.room,'name',p.handle,'size',(select count(*) from seats where room=i.room)))
  into invitations from invites i join parties a on a.id=i.room join players p on p.player=a.leader
  where i.guest=me and i.expires>now() and a.phase='lobby' and exists(select from friendships where accepted and me in(sender,recipient) and a.leader in(sender,recipient));
 select jsonb_agg(jsonb_build_object('handle',p.handle,'zone',l.zone,'x',l.x,'y',l.y,'battle',l.fighting,
   'classId',s.save_data#>>'{character,classId}','gender',s.save_data#>>'{character,gender}','level',s.save_data#>'{character,level}'))
 into neighbors from friendships f join players p on p.player=case when f.sender=me then f.recipient else f.sender end
 join locations l on l.player=p.player join public.rote_saves s on s.user_id=p.player
 where me in(f.sender,f.recipient) and f.accepted and l.seen>now()-interval '15 seconds'
 and (l.zone<>'lake-tomb' or exists(select from seats where room=rid and player=p.player));
 return jsonb_build_object('room',result,'near',coalesce(neighbors,'[]'),'invites',coalesce(invitations,'[]'));
end $$;
revoke all on function rote_private.limit_friends(),public.rote_party(text,jsonb) from public,anon;
grant execute on function public.rote_party(text,jsonb) to authenticated;
commit;
