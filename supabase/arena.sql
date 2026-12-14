-- Run once after setup.sql. S1 includes all of 14 January in Vietnam.
begin;
create schema if not exists rote_private;
revoke all on schema rote_private from public, anon, authenticated;
create table if not exists rote_private.calendar (
 singleton boolean primary key default true check(singleton),
 starts timestamptz not null default (date_trunc('day',now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh')
);
insert into rote_private.calendar(starts) values('2026-12-14 00:00+07') on conflict(singleton) do update set starts=excluded.starts;
create table if not exists rote_private.scores (
 season integer not null, player uuid not null references auth.users(id) on delete cascade,
 rating integer not null, placed boolean not null, serial bigint not null,
 team jsonb not null, stamp timestamptz not null default now(),
 primary key(season,player)
);
alter table rote_private.scores add column if not exists games integer not null default 0;
alter table rote_private.scores add column if not exists wins integer not null default 0;
create index if not exists arena_order on rote_private.scores(season,placed,rating desc,stamp,player);
alter table rote_private.scores enable row level security;
alter table rote_private.calendar enable row level security;
revoke all on all tables in schema rote_private from public,anon,authenticated;

-- No scheduled job required. A new partition of the ranking is visible at midnight,
-- even when the previous season ended while all players were offline.
create or replace function rote_private.season_no() returns integer language sql stable
set search_path='' as $$
 select case when now()<starts+interval '768 hours' then 1
 else 2+floor(extract(epoch from (now()-starts-interval '768 hours'))/2592000)::integer end from rote_private.calendar
$$;

-- Publish a combat snapshot only on a new result. Never publish the save itself.
create or replace function rote_private.record_result() returns trigger
language plpgsql security definer set search_path='' as $$
declare
 c jsonb:=new.save_data->'character';
 r jsonb:=c->'ranked';
 result jsonb:=r#>'{history,0}';
 n int:=rote_private.season_no();
 k text:='live-'||n;
 member_id text:=c#>>'{companions,activeId}';
 member jsonb:=c#>'{companions,roster}'->member_id;
 team jsonb;
 score int;
 placed boolean;
 seq bigint;
begin
 if (r->>'season'=k and result->>'season'=k and result->>'outcome' in ('win','loss','draw')
     and (c->>'level')::int between 30 and 105 and c->>'classId' in ('Fighter','Wizard','Warlock','Ranger','Rogue','Paladin')
     and coalesce(c->>'testServer','false')='false') is not true then return new; end if;
 if result->>'id' is not distinct from old.save_data#>>'{character,ranked,history,0,id}' then return new; end if;
 seq:=split_part(result->>'id','-',3)::bigint;
 placed:=jsonb_array_length(r->'placements')=3;
 score:=case when placed then (r->>'rating')::int else (r->>'seed')::int end;
 if (seq>0 and result->>'id'=k||'-'||seq and score between 0 and 10000000
     and jsonb_array_length(r->'placements') between 1 and 3) is not true then return new; end if;
 team:=jsonb_build_object('name',left(c->>'name',24),'gender',c->>'gender','classId',c->>'classId',
 'level',c->'level','ranks',c->'ranks','loadout',c->'loadout','equipment',c->'equipment',
 'companion',case when member->>'unlocked'='true' then jsonb_build_object('id',member_id,
 'level',member->'level','ranks',member->'ranks','basicRank',member->'basicRank',
 'loadout',member->'loadout','gearRanks',member->'gearRanks') end);
 if octet_length(team::text)>24000 then return new; end if;
 if score>2399 and not exists(select from rote_private.scores s where s.player=new.user_id and s.season=n and s.placed) then return new;end if;
 insert into rote_private.scores as s(season,player,rating,placed,serial,team,games,wins)
 values(n,new.user_id,score,placed,seq,team,1,(result->>'outcome'='win')::int)
 on conflict(season,player) do update set rating=excluded.rating,placed=excluded.placed,
 games=s.games+1,wins=s.wins+excluded.wins,serial=excluded.serial,team=excluded.team,stamp=now()
 where excluded.serial>s.serial and (not s.placed or (excluded.placed and excluded.rating between s.rating-32 and s.rating+42));
 return new;
exception when data_exception then return new;
end $$;
drop trigger if exists rote_arena_result on public.rote_saves;
create trigger rote_arena_result after update of save_data on public.rote_saves
for each row when (new.save_data#>>'{character,ranked,history,0,id}' is distinct from old.save_data#>>'{character,ranked,history,0,id}')
execute function rote_private.record_result();

create or replace function public.rote_arena() returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 me uuid:=auth.uid();
 n int:=rote_private.season_no();
 target int;
 lvl int;
 payload jsonb;
begin
 if me is null then raise exception 'Login required'; end if;
 select (save_data#>>'{character,level}')::int into lvl from public.rote_saves where user_id=me;
 select rating into target from rote_private.scores where season=n and player=me;
 target:=coalesce(target,least(1900,300+(lvl-30)*40));
 select jsonb_build_object('number',n,'now',now(),'ends',starts+interval '768 hours'+(n-1)*interval '720 hours',
 'mine',(select jsonb_build_object('wins',wins,'games',games,'position',pos,'rating',rating,'placed',placed)
 from (select player,placed,wins,games,rating,row_number() over(order by placed desc,rating desc,stamp,player) pos from rote_private.scores where season=n) z where player=me),
 'board',coalesce((select jsonb_agg(jsonb_build_object('name',team->>'name','classId',team->>'classId',
 'level',team->'level','rating',rating,'self',player=me) order by rating desc,stamp,player)
 from (select * from rote_private.scores where season=n and placed order by rating desc,stamp,player limit 50) b),'[]'::jsonb),
 'rivals',coalesce((select jsonb_agg(jsonb_build_object('team',team,'rating',rating,'placed',placed))
 from (select * from rote_private.scores where season=n and player<>me and lvl>=30
 and abs(rating-target)<=300 and abs((team->>'level')::int-lvl)<=8
 order by abs(rating-target),stamp desc limit 12) x),'[]'::jsonb),
 'past',coalesce((select jsonb_agg(jsonb_build_object('number',season,'rating',rating,
 'placed',placed,'position',pos,'players',players,'games',games,'wins',wins,
 'reward',case when placed then 500+250*least(9,rating/300) else 0 end) order by season desc)
 from (select player,season,rating,games,wins,placed,
 row_number() over(partition by season order by placed desc,rating desc,stamp,player) pos,
 count(*) filter(where placed) over(partition by season) players
 from rote_private.scores where season<n) h where player=me),'[]'::jsonb))
 into payload from rote_private.calendar;
 return payload;
end $$;
revoke all on function public.rote_arena() from public,anon;
grant execute on function public.rote_arena() to authenticated;
commit;
