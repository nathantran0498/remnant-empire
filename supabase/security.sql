-- Run after developer.sql and giftcodes.sql. On upgrade the old RPCs are
-- moved, not copied, so a previous web client cannot bypass the second factor.
begin;
drop function if exists public.rote_dev_login(text,text);
do $$
declare signature text;
begin
 foreach signature in array array['rote_dev_save(text,bigint,jsonb)','rote_dev_logout(text)','rote_dev_giftcodes(text,text,jsonb)'] loop
  if to_regprocedure('public.'||signature) is not null then
   if to_regprocedure('rote_private.'||signature) is null then
    execute 'alter function public.'||signature||' set schema rote_private';
   else execute 'drop function public.'||signature;end if;
  end if;
  execute 'revoke all on function rote_private.'||signature||' from public,anon,authenticated';
 end loop;
end $$;

alter table rote_private.dev_access
 add column if not exists mailbox uuid references auth.users(id) on delete set null,
 add column if not exists rotate_secret boolean not null default true,
 add column if not exists challenge_hash bytea,
 add column if not exists sent_at timestamptz,
 add column if not exists attempts integer not null default 0;
update rote_private.dev_access set token_hash=null,expires=null where rotate_secret;
create table if not exists rote_private.security_events(
 id bigint generated always as identity primary key,
 created timestamptz not null default clock_timestamp(),
 event text not null, warning boolean not null, actor uuid, detail text
);
create index if not exists security_time on rote_private.security_events(created);
create table if not exists rote_private.request_limits(
 actor uuid references auth.users(id) on delete cascade,
 scope text, since timestamptz not null, hits integer not null, primary key(actor,scope)
);
alter table rote_private.security_events enable row level security;
alter table rote_private.request_limits enable row level security;
revoke all on rote_private.security_events,rote_private.request_limits from public,anon,authenticated;

create or replace function rote_private.security_event(kind text,warn boolean default false,who uuid default null,info text default null)
returns void language plpgsql set search_path=pg_catalog,rote_private as $$
begin
 insert into security_events(event,warning,actor,detail) values(kind,warn,who,left(info,100));
 delete from security_events where created<now()-interval '90 days';
end $$;

-- Fixed window per user and operation. No IP addresses, tokens or gift codes logged.
create or replace function rote_private.allowed(who uuid,bucket text,cap integer) returns boolean
language plpgsql set search_path=pg_catalog,rote_private as $$
declare n int;
begin
 if who is null then return false;end if;
 insert into request_limits as r values(who,bucket,clock_timestamp(),1)
 on conflict(actor,scope) do update set
  since=case when r.since<=now()-interval '1 minute' then now() else r.since end,
  hits=case when r.since<=now()-interval '1 minute' then 1 else least(r.hits+1,cap+2) end
 returning hits into n;
 if n=cap+1 then perform security_event(case when bucket='combat' then 'fast_battles' else 'rate_limit' end,true,who,bucket);end if;
 return n<=cap;
end $$;
revoke all on function rote_private.allowed(uuid,text,integer),rote_private.security_event(text,boolean,uuid,text) from public,anon,authenticated;

-- Only the Edge Function uses this entry point. The mailbox is pinned by
-- immutable Auth UUID and verified email digest, never by client input.
alter table rote_private.dev_access add column if not exists mailbox_digest bytea;
create or replace function rote_private.bind_dev_mailbox(address text) returns void
language plpgsql set search_path=pg_catalog,rote_private as $$
declare account uuid;
begin
 select id into strict account from auth.users where lower(email)=lower(trim(address)) and email_confirmed_at is not null
  and deleted_at is null and (banned_until is null or banned_until<=now());
 update dev_access set mailbox=account,mailbox_digest=extensions.digest(lower(trim(address)),'sha256'),
   token_hash=null,expires=null,challenge_hash=null,rotate_secret=true where singleton;
 if not found then raise exception 'missing_developer';end if;
 perform security_event('mailbox_bound',true);
end $$;
revoke all on function rote_private.bind_dev_mailbox(text) from public,anon,authenticated;

create or replace function public.rote_admin(action text, data jsonb) returns jsonb
language plpgsql security definer set search_path=pg_catalog,rote_private as $$
declare
 a dev_access%rowtype; addr text; secret text; pw text; outcome jsonb; stamp timestamptz;
 op text; events jsonb;
begin
 select * into a from dev_access where singleton for update;
 if not found or a.mailbox is null then return '{"error":"disabled"}';end if;
 stamp:=clock_timestamp();
 if action in ('begin','attempt','confirm','delivery_error','invalid_code') then
  select email into addr from auth.users where id=a.mailbox and email_confirmed_at is not null and deleted_at is null
   and (banned_until is null or banned_until<=stamp) and extensions.digest(lower(email),'sha256')=a.mailbox_digest;
  if addr is null then return '{"error":"disabled"}';end if;
  if action='begin' then
   if a.window_start is null or a.window_start<=stamp-interval '1 minute' then
    update dev_access set window_start=stamp,failures=0 where singleton;
   elsif a.failures>=5 then return '{"error":"slow"}';end if;
   pw:=data->>'passphrase';
   if pw is null or octet_length(pw)>72 or extensions.crypt(pw,a.verifier) is distinct from a.verifier then
    update dev_access set failures=failures+1 where singleton;
    perform security_event('password_denied',true);
    return '{"error":"denied"}';
   end if;
   if a.sent_at>stamp-interval '60 seconds' or
      (select count(*) from security_events where event='challenge' and created>stamp-interval '1 hour')>=6 then return '{"error":"slow"}';end if;
   secret:=encode(extensions.gen_random_bytes(32),'hex');
   update dev_access set sent_at=stamp,attempts=0,challenge_hash=extensions.digest(secret,'sha256'),failures=0 where singleton;
   perform security_event('challenge');
   return jsonb_build_object('challenge',secret,'email',addr,'rotate',a.rotate_secret);
  end if;
  if a.challenge_hash is null or a.challenge_hash is distinct from extensions.digest(data->>'challenge','sha256')
   or a.sent_at is null or a.sent_at<=stamp-interval '5 minutes' then return '{"error":"expired"}';end if;
  if action='delivery_error' then
   update dev_access set challenge_hash=null where singleton;
   perform security_event('delivery_error',true);
   return '{"error":"delivery"}';
  elsif action='invalid_code' then
   perform security_event('code_denied',true);
   return '{"error":"code"}';
  elsif action='attempt' then
   if a.attempts>=5 then return '{"error":"slow"}';end if;
   update dev_access set attempts=attempts+1 where singleton;
   if a.rotate_secret then
    pw:=data->>'replacement';
    if pw is null or length(pw)<14 or octet_length(pw)>72 or pw !~ '[[:alpha:]]' or pw !~ '[0-9]'
      or extensions.crypt(pw,a.verifier)=a.verifier then return '{"error":"password"}';end if;
   end if;
   return jsonb_build_object('email',addr,'uid',a.mailbox);
  end if;
  -- confirm is sent only by the server after successful OTP verification.
  if a.attempts<1 or data->>'verified' is distinct from a.mailbox::text then return '{"error":"denied"}';end if;
  if a.rotate_secret then
   pw:=data->>'replacement';
   if pw is null or length(pw)<14 or octet_length(pw)>72 or pw !~ '[[:alpha:]]' or pw !~ '[0-9]'
     or extensions.crypt(pw,a.verifier)=a.verifier then return '{"error":"password"}';end if;
   update dev_access set verifier=extensions.crypt(pw,extensions.gen_salt('bf',12)),rotate_secret=false where singleton;
   perform security_event('password_changed');
  end if;
  secret:=encode(extensions.gen_random_bytes(32),'hex');
  update dev_access set challenge_hash=null,token_hash=extensions.digest(secret,'sha256'),expires=clock_timestamp()+interval '1 hour' where singleton;
  perform security_event('login');
  return jsonb_build_object('ticket',secret);
 end if;
 secret:=data->>'ticket';
 if a.rotate_secret or a.token_hash is null or extensions.digest(secret,'sha256') is distinct from a.token_hash
    or a.expires is null or a.expires<=stamp then return '{"error":"expired"}';end if;
 if action='logout' then
  perform rote_dev_logout(secret);
  perform security_event('logout');
  return '{"ok":true}';
 end if;
 if not allowed(a.mailbox,'dashboard',60) then return '{"error":"slow"}';end if;
 if action='audit' then
  select jsonb_agg(jsonb_build_object('time',e.created,'event',e.event,'warning',e.warning,'detail',e.detail,'player',p.handle) order by e.id desc)
  into events from (select * from security_events order by id desc limit 80) e left join players p on p.player=e.actor;
  return jsonb_build_object('events',coalesce(events,'[]'::jsonb));
 elsif action='save' then
  outcome:=rote_dev_save(secret,(data->>'expected')::bigint,data->'patch');
  perform security_event('balance',outcome ? 'error',null,coalesce(outcome->>'error','v'||(outcome->>'revision')));
 elsif action='gift' then
  op:=data->>'op';
  if op is null or op not in ('create','toggle','delete','history','list') then return '{"error":"invalid"}';end if;
  outcome:=rote_dev_giftcodes(secret,op,coalesce(data->'payload','{}'));
  perform security_event('gift_'||op,outcome ? 'error',null,coalesce(outcome->>'error',outcome->>'issued',case when op in ('delete','history','toggle') then (data#>>'{payload,id}')::uuid::text end));
 else return '{"error":"invalid"}';end if;
 return outcome;
exception when raise_exception or data_exception then
 perform security_event('rejected',true);
 return '{"error":"invalid"}';
end $$;
revoke all on function public.rote_admin(text,jsonb) from public,anon,authenticated;
grant execute on function public.rote_admin(text,jsonb) to service_role;

-- Cross-check the previous stored encounter before the existing economy checks.
create or replace function rote_private.guard_play() returns trigger
language plpgsql security definer set search_path=pg_catalog,rote_private as $$
declare
 c jsonb:=new.save_data->'character'; p jsonb:='{}';
 a jsonb; b jsonb; m jsonb; h jsonb; levels jsonb; items jsonb;
 season_key text; stake int; payout int; diff int; seed int; placed int;
 delta bigint; gains bigint:=0; lvl int;
begin
 if auth.uid() is null then return new;end if;
 if tg_op='UPDATE' then p:=old.save_data->'character';end if;
 lvl:=qty(c->'level');
 if c->'level' is distinct from p->'level' or c->'xp' is distinct from p->'xp' then
  select data into strict levels from rules where key='levels';
  if lvl<qty(p->'level') or lvl not between 1 and 105
    or (lvl=105 and qty(c->'xp')<>0)
    or (lvl<105 and qty(c->'xp')>=qty(levels->(lvl+1))-qty(levels->lvl))
    then raise exception 'invalid_xp_state';end if;
 end if;
 if c->'gearCounts' is distinct from p->'gearCounts' then
  select data into strict items from rules where key='sales';
  if exists(select from jsonb_each(c->'gearCounts') e where qty(e.value)>qty(p->'gearCounts'->e.key)
    and not (items ? split_part(e.key,'~',1))) then raise exception 'unknown_gear';end if;
  select coalesce(sum(greatest(0,qty(value)-qty(p->'gearCounts'->key))),0) into gains from jsonb_each(c->'gearCounts');
 end if;
 delta:=qty(c->'relz',999999999999)-qty(p->'relz',999999999999);
 if delta>=50000 or gains>=10 or (tg_op='UPDATE' and lvl>qty(p->'level')+3) then
  perform security_event('large_gain',true,new.user_id,format('Relz %s · Trang bị +%s · Lv.%s',delta,gains,lvl));
 end if;
 if c->>'rewardFight' is not null then
  if p->>'rewardFight' is not null and (p->'rewardFight' is distinct from c->'rewardFight'
    or p#>>'{world,zoneId}' is distinct from c#>>'{world,zoneId}'
    or p#>'{world,seeds}' is distinct from c#>'{world,seeds}') then raise exception 'changed_encounter';end if;
  -- Alert only, as a reconnect can flush many queued checkpoints.
  if p->>'rewardFight' is null then perform allowed(new.user_id,'combat',20);end if;
 end if;
 a:=p->'ranked'; b:=c->'ranked';
 if a is not distinct from b then return new;end if;
 m:=a->'current';h:=b#>'{history,0}';season_key:='live-'||season_no();
 if h->>'id' is distinct from a#>>'{history,0,id}' and h->>'id' is not null then
  if (m->>'status'='active' and m->>'id'=h->>'id' and h->>'season'=season_key and a->>'season'=season_key
     and b->>'season'=season_key and h->>'outcome' in ('win','loss','draw') and b->>'current' is null
     and h->>'id'=season_key||'-'||(a->>'serial') and qty(b->'serial')=qty(a->'serial')
     and lvl>=30) is not true then raise exception 'invalid_result';end if;
  stake:=qty(m->'stake',1200);
  payout:=case h->>'outcome' when 'win' then stake*2+stake/5 when 'draw' then stake else 0 end;
  if qty(h->'payout')<>payout or qty(h->'stake')<>stake or qty(h->'rating')<>qty(b->'rating')
   then raise exception 'invalid_payout';end if;
  placed:=jsonb_array_length(a->'placements');
  if placed<3 then
   seed:=greatest(0,least(2399,qty(a->'seed')+case h->>'outcome' when 'win' then 150 when 'loss' then -150 else 0 end));
   if b->'placements' is distinct from ((a->'placements')||jsonb_build_array(h->'outcome'))
     or qty(b->'seed')<>seed or qty(b->'rating')<>(case when placed=2 then seed else 0 end)
    then raise exception 'invalid_placement';end if;
  else
   diff:=qty(b->'rating')-qty(a->'rating');
   if b->'placements' is distinct from a->'placements' or (h->>'delta')::int is distinct from diff or
     not (case h->>'outcome' when 'win' then diff between 1 and 42 when 'loss' then diff between -32 and 0 else diff=0 end)
    then raise exception 'invalid_rating';end if;
  end if;
 else
  if m->>'status'='active' and b#>>'{current,status}'='active' and
     (b->>'serial' is distinct from a->>'serial' or m->'placement' is distinct from b#>'{current,placement}'
      or m#>'{opponent,rating}' is distinct from b#>'{current,opponent,rating}') then raise exception 'changed_match';end if;
  if b->>'season' is not distinct from a->>'season' then
   if qty(b->'rating')<>qty(a->'rating') or coalesce(b->'placements','[]') is distinct from coalesce(a->'placements','[]')
    or (a->>'seed' is not null and b->'seed' is distinct from a->'seed') then raise exception 'unexpected_rating';end if;
  elsif qty(b->'rating')<>0 or coalesce(b->'placements','[]')<>'[]' or b->>'season' is null
    or (b->>'season'<>season_key and (a->>'season' is not null or b->>'season'<>'tebacia-1')) then raise exception 'invalid_season';end if;
  if b#>>'{current,status}'='active' and m->>'status' is distinct from 'active' then
   if (lvl>=30 and b->>'season'=season_key and qty(b->'serial')>0
    and b#>>'{current,id}'=(b->>'season')||'-'||(b->>'serial')
    and jsonb_array_length(b->'placements') between 0 and 3 and qty(b->'seed')<=2399) is not true
    or exists(select from scores where player=new.user_id and season=season_no() and serial>=qty(b->'serial'))
    then raise exception 'invalid_match';end if;
  end if;
 end if;
 return new;
end $$;
revoke all on function rote_private.guard_play() from public,anon,authenticated;
drop trigger if exists rote_guard_play on public.rote_saves;
create trigger rote_guard_play before insert or update of save_data on public.rote_saves
 for each row execute function rote_private.guard_play();
commit;
