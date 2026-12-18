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
alter table rote_private.parties add column if not exists tower_floor int not null default 0;
alter table rote_private.parties add column if not exists balance_revision bigint not null default 0;
alter table rote_private.parties add column if not exists dungeon_level int;
-- Existing rooms retain the legacy map. New keys encode level and encounter count.
alter table rote_private.parties add column if not exists dungeon text not null default 'lake-tomb';
create or replace function rote_private.is_dungeon(z text) returns boolean
language sql immutable set search_path='' as $$
 select z='lake-tomb' or z ~ '^dungeon-([1-9][0-9]?|10[0-5])-[1-9][0-9]?-[a-z0-9][a-z0-9-]*$'
$$;
revoke all on function rote_private.is_dungeon(text) from public,anon,authenticated;
create table if not exists rote_private.seats(
 player uuid primary key references rote_private.players on delete cascade,
 room uuid not null references rote_private.parties on delete cascade,
 team jsonb not null,ready boolean not null default false,joined timestamptz default clock_timestamp());
-- Freeze the layout per run. Only the owning seat receives its reward seeds.
alter table rote_private.parties add column if not exists chest_layout jsonb;
alter table rote_private.parties add column if not exists flow jsonb;
alter table rote_private.parties add column if not exists loading_until bigint;
alter table rote_private.seats add column if not exists loaded_fight int;
alter table rote_private.parties add column if not exists fight_check jsonb;
alter table rote_private.seats add column if not exists opened jsonb not null default '{}';
update rote_private.parties set chest_layout='{"tomb-silver-1":[1,4.943,51],"tomb-silver-2":[3,15.55,35],"tomb-gold-1":[4,4.25,27],"tomb-silver-3":[5,13.526,19],"tomb-gold-2":[6,14.481,9.8]}'
 where dungeon='lake-tomb' and chest_layout is null;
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
 chest_id text:=payload->>'chest'; layout jsonb; chest jsonb; loot_level int;
 f jsonb; ms bigint; target_stage int; device text; side_id int; px real; py real;
 dungeon_key text; required_level int; total int; hunt jsonb; area jsonb;
 required_build text;
 n int; ver int; cmd jsonb:=payload->'cmd'; controller uuid;
begin
 if to_regclass('rote_private.game_release') is not null then
  select build into required_build from rote_private.game_release for share;
  if required_build is not null and payload->>'build' is distinct from required_build then
   raise exception 'update_required';
  end if;
 end if;
 select handle into nick from players where player=me;
 if to_regprocedure('rote_private.allowed(uuid,text,integer)') is not null then
  if op in ('create','invite','join','fight_request') and not rote_private.allowed(me,'group_actions',40) then return '{"error":"slow"}';end if;
 end if;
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
 dungeon_key:=case when op='create' then coalesce(payload->>'dungeon','lake-tomb') else r.dungeon end;
 if dungeon_key is not null then
  if length(dungeon_key)>48 then return '{"error":"dungeon"}';end if;
  -- A hunt uses the server's fixed exploration encounter, never a client-supplied roster.
  if not rote_private.is_dungeon(dungeon_key) then
   select data into area from rules where key='area:'||dungeon_key;
   hunt:=area->'hunt';
   if hunt is null or area->>'boss' is null then return '{"error":"dungeon"}';end if;
   required_level:=(area->>'min')::int;total:=1;
  elsif dungeon_key='lake-tomb' then required_level:=30;total:=7;
  else required_level:=split_part(dungeon_key,'-',2)::int;total:=split_part(dungeon_key,'-',3)::int;end if;
 end if;
 ms:=floor(extract(epoch from clock_timestamp())*1000);
 if hunt is not null and area->>'boss'='orven-65' and op in ('create','join','ready','start')
    and extract(hour from clock_timestamp() at time zone 'Asia/Ho_Chi_Minh') between 7 and 18 then return '{"error":"closed"}';end if;
 f:=r.flow;
 -- Keep opened doors. A timeout restores only the two side encounters.
 if f is not null and (f->>'deadline')::bigint between 1 and ms then
  f:=(f-'first')||jsonb_build_object('deadline',0);
  f:=jsonb_set(f,'{won}',coalesce((select jsonb_agg(v) from jsonb_array_elements(f->'won') v where v in ('0'::jsonb,'1'::jsonb)),'[]'));
  if r.phase='battle' and (f->>'target')::int>=2 then f:=f||'{"expired":true}';end if;
  update parties set stage=jsonb_array_length(f->'won'),flow=f where id=rid returning * into r;
 end if;
 -- A timed-out load returns everyone to the same checkpoint, without a result.
 if r.phase='battle' and r.loading_until is not null and
    (r.loading_until<=ms or f ? 'expired') then
  update seats set ready=false where room=rid;
  update parties set phase=case when hunt is null then 'map' else 'lobby' end,loading_until=null where id=rid returning * into r;
 end if;
 -- Serialize timeouts with casts so every client replays exactly one end.
 if r.phase='battle' and r.loading_until is null and r.owner_id is not null and r.deadline<=clock_timestamp() then
  update parties set commands=commands||jsonb_build_array(jsonb_build_object('actor',r.actor,'type','end','timedOut',true)),
    owner_id=null,deadline=null where id=rid returning * into r;
 end if;
 -- The party row is locked above. Expiry also invalidates late votes for this attempt.
 if r.fight_check is not null and ((r.fight_check->>'until')::bigint<=ms or
     (r.flow->>'deadline'='0' and r.fight_check->>'timed'='true')) then
  update parties set fight_check=null where id=rid returning * into r;
 end if;
 if op in ('create','join','ready','edit') then
  select save_data->'character' into c from public.rote_saves where user_id=me;
  if coalesce((c->>'level')::int,0) not between required_level and 105 or rote_private.is_dungeon(c#>>'{world,zoneId}') or c#>>'{ranked,current,status}'='active' then return '{"error":"level"}';end if;
  if hunt is not null and op<>'edit' then
   if coalesce((payload->>'battle')::boolean,false) then return '{"error":"busy"}';end if;
   if coalesce((c#>'{world,minibossRespawnAt}'->>dungeon_key)::bigint,0)>ms then return '{"error":"cooldown"}';end if;
   if op='create' and (z is distinct from dungeon_key or
     ((x1-(hunt->>'x')::real)^2+(y1-(hunt->>'y')::real)^2<=4) is not true) then return '{"error":"distance"}';end if;
  end if;
  member_id:=c#>>'{companions,activeId}';member:=c#>'{companions,roster}'->member_id;
 team:=jsonb_build_object('titleId',left(c#>>'{achievements,title}',32),'name',left(c->>'name',24),'gender',c->>'gender','classId',c->>'classId',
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
  layout:=case when hunt is null then coalesce(payload->'chests','{}') else '{}' end;
  if dungeon_key='dungeon-70-4-thunder-tower' then
   select jsonb_object_agg('tower-chest-'||i,jsonb_build_array(i+1,14.7,6.5)) into layout from generate_series(0,3) i;
  end if;
  if jsonb_typeof(layout)<>'object' or octet_length(layout::text)>16384 then return '{"error":"dungeon"}';end if;
  for chest_id,chest in select key,value from jsonb_each(layout) loop
   if chest_id !~ '^[a-zA-Z0-9_-]{1,64}$' or jsonb_typeof(chest)<>'array' or
    (jsonb_array_length(chest)=3 and (chest->>0)::int between 0 and total
     and (chest->>1)::real between 0 and 200 and (chest->>2)::real between 0 and 200) is not true
    then return '{"error":"dungeon"}';end if;
  end loop;
  if dungeon_key='dungeon-50-5-sewer' then f:='{"opens":0,"deadline":0,"won":[],"paid":[]}';end if;
  insert into parties(leader,dungeon,chest_layout,flow) values(me,dungeon_key,layout,f) returning id into rid;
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
   if (r.stage=total or (hunt is not null and r.phase='map')) and n>1 then
    delete from seats where player=me;
    if r.leader=me then
     update parties set leader=(select player from seats where room=rid order by joined limit 1) where id=rid;
    end if;
   elsif r.leader=me or not exists(select from locations where player=r.leader and seen>now()-interval '90 seconds') then delete from parties where id=rid;
   elsif r.phase='lobby' or r.stage=total then delete from seats where player=me;
   else return '{"error":"running"}';end if;
   rid:=null;
  elsif r.phase='lobby' then
   if op='invite' and me=r.leader then
    if n>=5 then return '{"error":"full"}';end if;
    if not exists(select from friendships where accepted and me in(sender,recipient) and who in(sender,recipient))
      or not exists(select from locations where player=who and seen>now()-interval '15 seconds' and not fighting and not rote_private.is_dungeon(zone))
      or exists(select from seats where player=who) then return '{"error":"busy"}';end if;
    if (select (save_data#>>'{character,level}')::int from public.rote_saves where user_id=who)<required_level then return '{"error":"level"}';end if;
    insert into invites(guest,room) values(who,rid) on conflict(guest,room) do update set expires=excluded.expires;
   elsif op in ('ready','edit') then
    update seats set ready=op='ready',team=party_api.team where player=me;
   elsif op='start' and r.leader=me then
    if n<2 or exists(select from seats s left join locations l using(player) where room=rid and
       (not ready or l.seen is null or l.seen<now()-interval '15 seconds' or l.fighting or rote_private.is_dungeon(l.zone))) then return '{"error":"ready"}';end if;
    if hunt is not null then
     if z is distinct from dungeon_key or ((x1-(hunt->>'x')::real)^2+(y1-(hunt->>'y')::real)^2<=4) is not true
      then return '{"error":"distance"}';end if;
     if exists(select from seats s join public.rote_saves v on v.user_id=s.player where s.room=rid
      and coalesce((v.save_data#>'{character,world,minibossRespawnAt}'->>dungeon_key)::bigint,0)>ms)
      then return '{"error":"cooldown"}';end if;
     update parties set phase='battle',party_size=n,dungeon_level=(hunt->>'level')::int,
      loading_until=ms+90000,fight=fight+1,commands='[]',owner_id=null,actor=null,deadline=null where id=rid;
    else
     update parties set phase='map',party_size=n,
      dungeon_level=(select round(avg((s.team->>'level')::int))::int from seats s where s.room=rid) where id=rid;
    end if;
    delete from invites where room=rid;
   else return '{"error":"changed"}';end if;
  elsif r.fight_check is not null then
   if op not in ('fight_yes','fight_no') or payload->>'attempt' is distinct from r.fight_check->>'id'
    then return '{"error":"changed"}';end if;
   if op='fight_no' then
    update parties set fight_check=null where id=rid;
   else
    update seats set ready=true where room=rid and player=me;
    if n>=2 and n=r.party_size and not exists(select from seats where room=rid and not ready) then
     if exists(select from seats s left join locations l using(player) where s.room=rid and
       (l.seen is null or l.seen<now()-interval '15 seconds' or l.zone is distinct from r.dungeon)) then
      update parties set fight_check=null where id=rid;
     else
      if f is not null then f:=(f-'expired')||jsonb_build_object('target',r.fight_check->'stage');end if;
      update parties set phase='battle',flow=f,loading_until=ms+90000,fight_check=null,fight=fight+1,arena=null,
       commands='[]',owner_id=null,actor=null,deadline=null where id=rid;
     end if;
    end if;
   end if;
  elsif op='device' and f is not null and me=r.leader and r.phase='map' then
   device:=payload->>'key';
   select x,y into px,py from (values ('lever',24.9,33),('w',16.8,21.5),('e',33.2,21.5),
     ('panel-w',4.5,17),('panel-e',45.5,17)) points(k,x,y) where k=device;
   if z is distinct from r.dungeon or ((x1-px)^2+(y1-py)^2<=4) is not true then return '{"error":"device"}';end if;
   if device='lever' and (f->>'opens')::bigint=0 then f:=f||jsonb_build_object('opens',ms+2000);
   elsif device in ('w','e') and not (f ? device) then
    if ((f->'won' @> '[0]')::int+(f->'won' @> '[1]')::int)<=((f ? 'w')::int+(f ? 'e')::int)
      then return '{"error":"card"}';end if;
    f:=f||jsonb_build_object(device,true);
   elsif device in ('panel-w','panel-e') and not (f ? 'done') then
    side_id:=case when device='panel-w' then 2 else 3 end;
    if not (f->'won' @> jsonb_build_array(side_id)) then return '{"error":"guard"}';end if;
    if not (f ? 'first') then f:=f||jsonb_build_object('first',right(device,1),'deadline',ms+600000);
    elsif f->>'first'<>right(device,1) then f:=f||'{"done":true,"deadline":0}';
    end if;
   else return '{"error":"device"}';end if;
   update parties set flow=f where id=rid;
  elsif op='chest' then
   chest:=r.chest_layout->chest_id;
   if r.phase<>'map' or z is distinct from r.dungeon or chest is null or (r.dungeon='dungeon-70-4-thunder-tower' and r.tower_floor+1<>(chest->>0)::int) or r.stage<(chest->>0)::int
    or ((x1-(chest->>1)::real)^2+(y1-(chest->>2)::real)^2<=12.25) is not true
    then return '{"error":"chest"}';end if;
   select (save_data#>>'{character,level}')::int into loot_level from public.rote_saves where user_id=me;
   update seats set opened=opened||jsonb_build_object(chest_id,jsonb_build_object(
     'seed',1+floor(random()*2147483646)::int,'level',loot_level))
    where player=me and room=rid and not (opened ? chest_id);
  elsif op='ascend' and r.dungeon='dungeon-70-4-thunder-tower' and r.phase='map' and me=r.leader then
   if r.stage not between 1 and 3 or r.tower_floor+1<>r.stage or r.stage is distinct from (payload->>'stage')::int
     or z is distinct from r.dungeon or ((x1-12)^2+(y1-3.8)^2<=6.25) is not true then return '{"error":"changed"}';end if;
   update parties set tower_floor=r.stage where id=rid;
  elsif op='fight_request' and hunt is null and z=r.dungeon and me=r.leader and r.phase='map' and r.stage<total and r.fight=(payload->>'fight')::int then
   if r.dungeon='dungeon-70-4-thunder-tower' and r.tower_floor<>r.stage then return '{"error":"changed"}';end if;
   target_stage:=(payload->>'stage')::int;
   if f is null then
    if target_stage is distinct from r.stage then return '{"error":"changed"}';end if;
   else
    if (f->'won' @> jsonb_build_array(target_stage)) or
      (case target_stage when 0 then (f->>'opens')::bigint between 1 and ms
       when 1 then (f->>'opens')::bigint between 1 and ms
       when 2 then f ? 'w' when 3 then f ? 'e' when 4 then f ? 'done' else false end) is not true
      then return '{"error":"device"}';end if;
   end if;
   update seats set ready=false where room=rid;
   update parties set fight_check=jsonb_build_object('id',gen_random_uuid(),'stage',target_stage,
    'until',ms+45000,'timed',coalesce((f->>'deadline')::bigint,0)>0) where id=rid;
  elsif r.phase='battle' and r.loading_until is not null then
   if op<>'loaded' or (payload->>'fight')::int is distinct from r.fight then return '{"error":"changed"}';end if;
   update seats set loaded_fight=r.fight where player=me and room=rid;
   if n=r.party_size and n between 2 and 5 and not exists(
     select from seats s left join locations l using(player) where s.room=rid and
      (s.loaded_fight is distinct from r.fight or l.seen is null or l.seen<now()-interval '12 seconds')
   ) then update parties set loading_until=null where id=rid;end if;
  elsif r.phase='battle' then
   ver:=jsonb_array_length(r.commands);
   if (payload->>'fight')::int is distinct from r.fight or (payload->>'ver')::int is distinct from ver then return '{"error":"changed"}';end if;
   select s.player into controller from seats s join locations l using(player) where room=rid and l.seen>now()-interval '12 seconds'
    order by (s.player=r.leader) desc,joined limit 1;
   if op='turn' and me=controller and (r.owner_id is null or (payload->>'previous')=r.actor) and exists(select from seats where room=rid and player=who) and payload->>'actor' is distinct from r.actor then
    update parties set owner_id=who,actor=left(payload->>'actor',120),deadline=clock_timestamp()+interval '30 seconds' where id=rid;
   elsif op='finish' and me=controller and (payload->>'win')::boolean is not null then
    if f is not null and not (f ? 'expired') and (payload->>'win')::boolean then
     f:=jsonb_set(f,'{won}',(f->'won')||(f->'target'));
     if not (f->'paid' @> jsonb_build_array(f->'target')) then f:=jsonb_set(f,'{paid}',(f->'paid')||(f->'target'));end if;
    end if;
    if r.dungeon='dungeon-70-4-thunder-tower' and r.stage=1 and not (payload->>'win')::boolean then
     delete from parties where id=rid;
     rid:=null;
    else
    update parties set phase='map',flow=f,stage=case when f is null then stage+(payload->>'win')::boolean::int else jsonb_array_length(f->'won') end,owner_id=null,actor=null,deadline=null where id=rid;
    end if;
   elsif op='play' and r.owner_id is not null and r.actor=payload->>'actor' and jsonb_typeof(cmd)='object' and octet_length(cmd::text)<2048 and
    ((r.owner_id=me and clock_timestamp()<r.deadline and cmd->>'type' in ('cast','end')) or
     (me=controller and cmd->>'type'='auto' and not exists(select from locations where player=r.owner_id and seen>now()-interval '12 seconds'))) then
     update parties set commands=commands||jsonb_build_array(cmd||jsonb_build_object('actor',r.actor)),
       owner_id=case when cmd->>'type'='cast' then owner_id end,deadline=case when cmd->>'type'='cast' then deadline end where id=rid;
   else return '{"error":"changed"}';end if;
  else return '{"error":"changed"}';end if;
 end if;
 if rid is not null then
  update parties set touched=now() where id=rid returning * into r;
  select s.player into controller from seats s join locations l using(player) where room=rid and l.seen>now()-interval '12 seconds'
    order by (s.player=r.leader) desc,joined limit 1;
  ver:=jsonb_array_length(r.commands);
  result:=jsonb_build_object('id',rid,'dungeon',r.dungeon,'boss',area->>'boss','total',total,'leader',r.leader=me,'abandoned',not exists(select from locations where player=r.leader and seen>now()-interval '90 seconds'),'control',controller=me,'phase',r.phase,'seed',r.seed,'stage',r.stage,
   'floor',r.tower_floor,'opened',(select opened from seats where room=rid and player=me),
   'balanceRevision',r.balance_revision,'loadingUntil',case when r.phase='battle' then r.loading_until end,'check',r.fight_check,'flow',r.flow,'now',ms,'size',r.party_size,'level',r.dungeon_level,'fight',r.fight,'arena',r.arena,'actor',r.actor,'mine',r.owner_id=me,'turnDeadline',floor(extract(epoch from r.deadline)*1000),'seconds',greatest(0,ceil(extract(epoch from r.deadline-clock_timestamp()))),
   'absent',not exists(select from locations where player=r.owner_id and seen>now()-interval '12 seconds'),
   'ver',ver,'commands',case when r.fight is distinct from (payload->>'known')::int or ver is distinct from (payload->>'count')::int then r.commands end,
   'members',(select jsonb_agg(jsonb_build_object('handle',p.handle,'team',s.team,'loaded',coalesce(s.loaded_fight=r.fight,false),'ready',s.ready,'self',s.player=me,
      'online',l.seen>now()-interval '12 seconds','x',l.x,'y',l.y,'zone',l.zone) order by (s.player=r.leader) desc,s.joined,p.handle)
     from seats s join players p using(player) left join locations l using(player) where s.room=rid));
 end if;
 select jsonb_agg(jsonb_build_object('id',i.room,'dungeon',a.dungeon,'name',p.handle,'size',(select count(*) from seats where room=i.room)))
  into invitations from invites i join parties a on a.id=i.room join players p on p.player=a.leader
  where i.guest=me and i.expires>now() and a.phase='lobby' and exists(select from friendships where accepted and me in(sender,recipient) and a.leader in(sender,recipient));
 select jsonb_agg(jsonb_build_object('handle',p.handle,'titleId',left(s.save_data#>>'{character,achievements,title}',32),'zone',l.zone,'x',l.x,'y',l.y,'battle',l.fighting,
   'classId',s.save_data#>>'{character,classId}','gender',s.save_data#>>'{character,gender}','level',s.save_data#>'{character,level}'))
 into neighbors from friendships f join players p on p.player=case when f.sender=me then f.recipient else f.sender end
 join locations l on l.player=p.player join public.rote_saves s on s.user_id=p.player
 where me in(f.sender,f.recipient) and f.accepted and l.seen>now()-interval '15 seconds'
 and (not rote_private.is_dungeon(l.zone) or exists(select from seats where room=rid and player=p.player));
 return jsonb_build_object('room',result,'near',coalesce(neighbors,'[]'),'invites',coalesce(invitations,'[]'));
end $$;
revoke all on function rote_private.limit_friends(),public.rote_party(text,jsonb) from public,anon;
grant execute on function public.rote_party(text,jsonb) to authenticated;
commit;
