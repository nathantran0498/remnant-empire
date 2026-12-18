-- Install after operations.sql, session.sql and developer.sql. Safe to run again.
-- No public codes or rewards are created by this migration.
begin;
create table if not exists rote_private.giftcodes (
 id uuid primary key default gen_random_uuid(),
 created timestamptz not null default clock_timestamp(),
 recipient uuid,
 code_text text not null,
 deleted_at timestamptz,
 per_account int default 1 check(per_account>0),
 cooldown_seconds int not null default 0 check(cooldown_seconds>=0),
 digest bytea not null unique,
 label text not null check(length(label) between 1 and 100),
 rewards jsonb not null check(jsonb_typeof(rewards)='object' and rewards <> '{}'),
 starts timestamptz not null default now(),
 ends timestamptz,
 min_level int not null default 1 check(min_level between 1 and 105),
 max_level int not null default 105 check(max_level between min_level and 105),
 class_id text check(class_id in ('Fighter','Paladin','Rogue','Ranger','Warlock','Wizard')),
 max_claims int check(max_claims>0),
 claimed int not null default 0 check(claimed>=0 and claimed<=max_claims),
 enabled boolean not null default true,
 check(ends>starts)
);
create table if not exists rote_private.gift_claims (
 code_id uuid not null references rote_private.giftcodes(id),
 player uuid not null references auth.users(id) on delete cascade,
 request_id uuid not null,
 save_revision bigint not null,
 rewards jsonb not null,
 received_at timestamptz not null default clock_timestamp(),
 primary key(player,request_id)
);
create index if not exists gift_claim_history on rote_private.gift_claims(code_id,player,received_at desc);
create table if not exists rote_private.gift_attempts (
 player uuid primary key references auth.users(id) on delete cascade,
 since timestamptz not null,
 attempts int not null
);
alter table rote_private.giftcodes enable row level security;
alter table rote_private.gift_claims enable row level security;
alter table rote_private.gift_attempts enable row level security;
revoke all on rote_private.giftcodes,rote_private.gift_claims,rote_private.gift_attempts from public,anon,authenticated;

-- Explicit allow-list. Administrators cannot accidentally address unrelated save fields.
create or replace function rote_private.gift_path(item text) returns text[]
language sql immutable set search_path='' as $$
 select case
  when item in ('relz','companionTokens') then array[item]
  when item in ('chest','rename','reset') then array['gifts',item]
  when item ~ '^industrial-(wood|sandal|stone|copper|hide|gem|fine-hide|water-spirit)-[1-5]$' then array['world','materials',item]
  when item ~ '^knowledge-scroll-[1-5]$' then array['knowledgeScrolls',item]
 end
$$;
revoke all on function rote_private.gift_path(text) from public,anon,authenticated;

create or replace function rote_private.issue_giftcode(
 code text, label text, rewards jsonb, starts timestamptz default now(),
 ends timestamptz default null, max_claims int default null, min_level int default 1,
 max_level int default 105, class_id text default null
) returns uuid language plpgsql set search_path=pg_catalog,rote_private as $$
declare normalized text:=upper(btrim(code)); new_id uuid; r record;
begin
 if normalized is null or normalized !~ '^[A-Z0-9_-]{4,48}$' then raise exception 'invalid_code';end if;
 if jsonb_typeof(rewards) is distinct from 'object' or rewards='{}' then raise exception 'invalid_rewards';end if;
 for r in select * from jsonb_each(rewards) loop
  if gift_path(r.key) is null or qty(r.value)<1 then raise exception 'invalid_reward: %',r.key;end if;
 end loop;
 insert into giftcodes(code_text,digest,label,rewards,starts,ends,max_claims,min_level,max_level,class_id)
 values(normalized,sha256(convert_to(normalized,'UTF8')),label,rewards,starts,ends,max_claims,min_level,max_level,class_id)
 returning id into new_id;
 return new_id;
end $$;
revoke all on function rote_private.issue_giftcode(text,text,jsonb,timestamptz,timestamptz,int,int,int,text) from public,anon,authenticated;

-- Runs AFTER rote_validate_economy in the alphabetical BEFORE-trigger order.
-- Only an exact, private receipt for the next revision can add rewards.
create or replace function rote_private.credit_giftcode() returns trigger
language plpgsql security definer set search_path=pg_catalog,rote_private as $$
declare c jsonb:=new.save_data->'character'; bundle jsonb; r record; path text[]; total bigint; lim bigint;
begin
 -- Lv5 scrolls may only be credited by this receipt, not an ordinary client save.
 if auth.uid() is not null and qty(c#>'{knowledgeScrolls,knowledge-scroll-5}') >
    (case when tg_op='UPDATE' then qty(old.save_data#>'{character,knowledgeScrolls,knowledge-scroll-5}') else 0 end)
 then raise exception 'invalid_scroll';end if;
 if not (new.save_data ? '_gift_request') then return new;end if;
 if tg_op<>'UPDATE' then raise exception 'invalid_receipt';end if;
 select rewards into strict bundle from gift_claims where player=new.user_id
  and request_id=(new.save_data->>'_gift_request')::uuid and save_revision=old.revision+1;
 for r in select * from jsonb_each(bundle) loop
  path:=gift_path(r.key);
  if path is null or qty(r.value)<1 then raise exception 'invalid_reward';end if;
  lim:=case when r.key='relz' then 999999999999 else 1000000000 end;
  total:=qty(c#>path,lim)+qty(r.value);
  if total>lim then raise exception 'gift_capacity';end if;
  for i in 1..cardinality(path)-1 loop
   if c#>path[1:i] is null then c:=jsonb_set(c,path[1:i],'{}');end if;
  end loop;
  c:=jsonb_set(c,path,to_jsonb(total));
  if c#>path is distinct from to_jsonb(total) then raise exception 'gift_capacity';end if;
 end loop;
 new.save_data:=jsonb_set(new.save_data-'_gift_request','{character}',c);
 return new;
end $$;
revoke all on function rote_private.credit_giftcode() from public,anon,authenticated;
drop trigger if exists rote_z_credit_giftcode on public.rote_saves;
create trigger rote_z_credit_giftcode before insert or update of save_data on public.rote_saves
 for each row execute function rote_private.credit_giftcode();

create or replace function public.rote_redeem_code(code text,expected_revision bigint,request_id uuid)
returns jsonb language plpgsql security definer set search_path=pg_catalog,rote_private as $$
declare
 me uuid:=auth.uid(); c jsonb; v bigint; entry giftcodes%rowtype; receipt gift_claims%rowtype;
 normalized text:=upper(btrim(code)); stamp timestamptz; tries int; uses bigint; latest timestamptz; wait_for int; saved jsonb;
begin
 if me is null or request_id is null then raise exception 'session_lost';end if;
 select s.save_data->'character',s.revision into c,v from public.rote_saves s
 join game_sessions g on g.player=s.user_id and g.sid=(auth.jwt()->>'session_id')::uuid
 where s.user_id=me for update of s;
 if not found then raise exception 'session_lost';end if;
 if to_regprocedure('rote_private.allowed(uuid,text,integer)') is not null then
  if not rote_private.allowed(me,'giftcode',15) then return '{"error":"slow"}';end if;
 end if;
 select * into receipt from gift_claims h where h.player=me and h.request_id=$3;
 if found and v=receipt.save_revision and v=expected_revision+1 then
  return jsonb_build_object('revision',v,'rewards',receipt.rewards);
 end if;
 if found then return '{"error":"stale"}';end if;
 if v is distinct from expected_revision then return '{"error":"stale"}';end if;
 stamp:=clock_timestamp();
 insert into gift_attempts as a values(me,stamp,1)
 on conflict(player) do update set
  attempts=case when a.since<=stamp-interval '1 minute' then 1 else least(11,a.attempts+1) end,
  since=case when a.since<=stamp-interval '1 minute' then stamp else a.since end
 returning attempts into tries;
 if tries>10 then return '{"error":"slow"}';end if;
 if normalized is null or normalized !~ '^[A-Z0-9_-]{4,48}$' then return '{"error":"invalid"}';end if;
 select * into entry from giftcodes where digest=sha256(convert_to(normalized,'UTF8')) for update;
 if not found or not entry.enabled or entry.deleted_at is not null or (entry.recipient is not null and entry.recipient<>me) then return '{"error":"invalid"}';end if;
 select count(*),max(received_at) into uses,latest from gift_claims where player=me and code_id=entry.id;
 if uses>=entry.per_account then return '{"error":"used"}';end if;
 stamp:=clock_timestamp();
 if stamp<entry.starts then return '{"error":"early"}';end if;
 if stamp>=entry.ends then return '{"error":"expired"}';end if;
 if entry.claimed>=entry.max_claims then return '{"error":"exhausted"}';end if;
 wait_for:=ceil(extract(epoch from latest+make_interval(secs=>entry.cooldown_seconds)-stamp));
 if wait_for>0 then return jsonb_build_object('error','cooldown','seconds',wait_for);end if;
 if qty(c->'level') not between entry.min_level and entry.max_level then
  return jsonb_build_object('error','level','min',entry.min_level,'max',entry.max_level);
 end if;
 if entry.class_id is not null and entry.class_id is distinct from c->>'classId' then
  return jsonb_build_object('error','class','classId',entry.class_id);
 end if;
 if c ? 'rewardFight' or c#>>'{ranked,current,status}'='active' then return '{"error":"battle"}';end if;
 insert into gift_claims(code_id,player,request_id,save_revision,rewards) values(entry.id,me,$3,v+1,entry.rewards);
 update gift_attempts set attempts=attempts-1 where player=me;
 update giftcodes set claimed=claimed+1 where id=entry.id;
 update public.rote_saves set save_data=save_data||jsonb_build_object('_gift_request',$3,'writeId',$3,'savedAt',stamp)
 where user_id=me returning revision,save_data into strict v,saved;
 if saved ? '_gift_request' or v<>expected_revision+1 then raise exception 'gift_not_saved';end if;
 return jsonb_build_object('revision',v,'rewards',entry.rewards);
exception when raise_exception then
 if sqlerrm='gift_capacity' then return '{"error":"capacity"}';end if;
 raise;
end $$;
revoke all on function public.rote_redeem_code(text,bigint,uuid) from public,anon;
grant execute on function public.rote_redeem_code(text,bigint,uuid) to authenticated;
-- The Dashboard already authenticates with a short-lived developer ticket.
-- Player eligibility uses the immutable account UUID, never a mutable display name.
create or replace function rote_private.rote_dev_giftcodes(ticket text,op text,payload jsonb default '{}')
returns jsonb language plpgsql security definer set search_path=pg_catalog,rote_private as $$
declare
 who uuid; target text; found_ids uuid[]; normalized text; chosen uuid;
 result jsonb; starts_at timestamptz; ends_at timestamptz; cap int; personal int:=1; cooldown int:=0;
begin
 perform from dev_access where token_hash=extensions.digest(ticket,'sha256') and expires>clock_timestamp() for update;
 if not found then return '{"error":"expired"}';end if;
 if jsonb_typeof(payload) is distinct from 'object' or octet_length(payload::text)>8192 then return '{"error":"invalid"}';end if;
 if op='create' then
  normalized:=upper(btrim(payload->>'code'));
  if normalized is null or normalized !~ '^[A-Z0-9_-]{4,48}$' then return '{"error":"code"}';end if;
  if payload->>'audience'='player' then
   target:=normalize(btrim(payload->>'target'));
   if coalesce(target,'')='' then return '{"error":"target"}';end if;
   select array_agg(p.player) into found_ids from players p
    where p.handle=target or (strpos(target,'#')=0 and left(p.handle,-5)=target);
   if found_ids is null then return '{"error":"target"}';end if;
   if cardinality(found_ids)<>1 then return '{"error":"ambiguous"}';end if;
   who:=found_ids[1];
  elsif payload->>'audience' is distinct from 'all' then return '{"error":"target"}';end if;
  if payload->>'quota'='limited' then
   cap:=(payload->>'limit')::int;
   if cap is null or cap<1 then return '{"error":"limit"}';end if;
  elsif payload->>'quota' is distinct from 'unlimited' then return '{"error":"limit"}';end if;
  if payload->>'frequency'='repeat' then
   personal:=(payload->>'perAccount')::int;
   if personal is null or personal<2 then return '{"error":"limit"}';end if;
  elsif payload->>'frequency'='unlimited' then personal:=null;
  elsif coalesce(payload->>'frequency','once')<>'once' then return '{"error":"invalid"}';end if;
  if personal is distinct from 1 then cooldown:=coalesce((payload->>'cooldown')::int,0);end if;
  starts_at:=coalesce((payload->>'starts')::timestamptz,clock_timestamp());
  ends_at:=(payload->>'ends')::timestamptz;
  if ends_at<=greatest(starts_at,clock_timestamp()) then return '{"error":"dates"}';end if;
  chosen:=issue_giftcode(normalized,btrim(payload->>'label'),payload->'rewards',
    starts_at,ends_at,cap,coalesce((payload->>'minLevel')::int,1),
    coalesce((payload->>'maxLevel')::int,105),nullif(payload->>'classId',''));
  update giftcodes set recipient=who,per_account=personal,cooldown_seconds=cooldown where id=chosen;
 elsif op='history' then
  select coalesce(jsonb_agg(to_jsonb(a) order by a.latest desc,a.handle),'[]') into result from (
   select p.handle,count(*) as uses,max(h.received_at) as latest
   from gift_claims h join players p on p.player=h.player
   where h.code_id=(payload->>'id')::uuid
   group by p.player,p.handle order by latest desc,p.handle limit 31
   offset greatest(0,coalesce((payload->>'offset')::int,0))
  ) a;
  return jsonb_build_object('history',result);
 elsif op='delete' then
  -- Retire permanently. Preserve receipts and reserve the code against accidental reuse.
  update giftcodes set deleted_at=clock_timestamp(),enabled=false where id=(payload->>'id')::uuid and deleted_at is null;
  if not found then return '{"error":"missing"}';end if;
 elsif op='toggle' then
  if jsonb_typeof(payload->'enabled') is distinct from 'boolean' then return '{"error":"invalid"}';end if;
  update giftcodes set enabled=(payload->>'enabled')::boolean where id=(payload->>'id')::uuid and deleted_at is null;
  if not found then return '{"error":"missing"}';end if;
 elsif op is distinct from 'list' then return '{"error":"invalid"}';end if;
 select coalesce(jsonb_agg(to_jsonb(row_data) order by row_data.created desc,row_data.id),'[]') into result
 from (
   select g.id,g.code_text,g.per_account,g.cooldown_seconds,g.label,g.rewards,g.created,g.starts,g.ends,g.class_id,g.min_level,g.max_level,
    g.max_claims,g.claimed,g.enabled,case when g.recipient is null then null else coalesce(p.handle,'Tài khoản đã xóa') end as recipient,
    case when not g.enabled then 'disabled' when now()>=g.ends then 'expired'
     when g.claimed>=g.max_claims or (g.recipient is not null and g.claimed>=g.per_account) then 'exhausted'
     when now()<g.starts then 'early' else 'active' end as status
   from giftcodes g left join players p on p.player=g.recipient where g.deleted_at is null
   order by g.created desc,g.id limit 31 offset greatest(0,coalesce((payload->>'offset')::int,0))
 ) row_data;
 return jsonb_build_object('items',result,'issued',chosen);
exception
 when unique_violation then return '{"error":"duplicate"}';
 when check_violation or not_null_violation or data_exception or raise_exception then return '{"error":"invalid"}';
end $$;
revoke all on function rote_private.rote_dev_giftcodes(text,text,jsonb) from public,anon,authenticated;
commit;
