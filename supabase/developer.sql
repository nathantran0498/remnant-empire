-- Requires party.sql. Credentials are provisioned separately, never shipped with the game.
begin;
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
create table if not exists rote_private.dev_access(
 singleton boolean primary key default true check(singleton), verifier text not null,
 token_hash bytea, expires timestamptz, window_start timestamptz, failures int not null default 0);
create table if not exists rote_private.tuning(
 revision bigint primary key, payload jsonb not null, saved_at timestamptz default now(), changed jsonb);
insert into rote_private.tuning values(0,'{}',now(),null) on conflict do nothing;
create table if not exists rote_private.tuning_fields(
 path text primary key, fields jsonb not null);
revoke all on rote_private.dev_access,rote_private.tuning,rote_private.tuning_fields from anon,authenticated,public;
create or replace function public.rote_dev_login(login_id text, passphrase text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare a rote_private.dev_access; secret text;
begin
 select * into a from rote_private.dev_access where singleton is true for update;
 if not found then return '{"error":"disabled"}';end if;
 if a.window_start is null or a.window_start<now()-interval '1 minute' then
  update rote_private.dev_access set window_start=now(),failures=0 where singleton is true;
 elsif a.failures>=5 then return '{"error":"slow"}';end if;
 if lower(login_id) is distinct from 'dev@rote.vn' or passphrase is null or octet_length(passphrase)>72
    or extensions.crypt(passphrase,a.verifier) is distinct from a.verifier then
  update rote_private.dev_access set failures=failures+1 where singleton is true;
  return '{"error":"denied"}';
 end if;
 secret:=encode(extensions.gen_random_bytes(32),'hex');
 update rote_private.dev_access set failures=0,token_hash=extensions.digest(secret,'sha256'),expires=now()+interval '4 hours' where singleton is true;
 return jsonb_build_object('ticket',secret);
end $$;
create or replace function public.rote_dev_logout(ticket text) returns boolean
language sql security definer set search_path='' as $$
 update rote_private.dev_access set token_hash=null,expires=null where token_hash=extensions.digest(ticket,'sha256') returning true;
$$;
create or replace function public.rote_balance(known bigint default -1, requested bigint default null) returns jsonb
language sql stable security definer set search_path='' as $$
 select case when revision=known then jsonb_build_object('revision',revision)
  else jsonb_build_object('revision',revision,'values',payload) end
 from rote_private.tuning where requested is null or revision=requested order by revision desc limit 1;
$$;
-- One atomic batch. Reject stale edits and fields that are not in the server catalog.
create or replace function public.rote_dev_save(ticket text, expected bigint, patch jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare old rote_private.tuning; item record; field record; rules jsonb; spec jsonb; val numeric; part jsonb; other_key text; lower_value numeric; upper_value numeric;
begin
 perform from rote_private.dev_access where token_hash=extensions.digest(ticket,'sha256') and expires>now() for update;
 if not found then return '{"error":"expired"}';end if;
 select * into strict old from rote_private.tuning order by revision desc limit 1;
 if expected is distinct from old.revision then return '{"error":"stale"}';end if;
 if jsonb_typeof(patch) is distinct from 'object' or patch='{}' or octet_length(patch::text)>262144 then raise exception 'invalid_patch';end if;
 for item in select * from jsonb_each(patch) loop
  select fields into rules from rote_private.tuning_fields where path=item.key;
  if not found or jsonb_typeof(item.value)<>'object' or item.value='{}' then raise exception 'invalid_path';end if;
  part:=coalesce(old.payload->item.key,'{}');
  for field in select * from jsonb_each(item.value) loop
   spec:=rules->field.key;
   if spec is null then raise exception 'invalid_field';end if;
   if field.value='null' then part:=part-field.key;continue;end if;
   if jsonb_typeof(field.value)<>'number' then raise exception 'invalid_number';end if;
   val:=field.value::text::numeric;
   if val<(spec->>0)::numeric or val>(spec->>1)::numeric or scale(val)>6 or
      ((spec->>2)::int>0 and mod(val,(spec->>2)::int)<>0) then raise exception 'invalid_number';end if;
   part:=part||jsonb_build_object(field.key,val);
  end loop;
  for field in select * from jsonb_each(rules) where key ~ '(^|[.])min([.]|$)' loop
   other_key:=replace(field.key,'min','max');
   if rules ? other_key then
    lower_value:=coalesce(part->>field.key,field.value->>3)::numeric;
    upper_value:=coalesce(part->>other_key,rules->other_key->>3)::numeric;
    if lower_value>upper_value then raise exception 'invalid_range';end if;
   end if;
  end loop;
  if part='{}' then old.payload:=old.payload-item.key;else old.payload:=old.payload||jsonb_build_object(item.key,part);end if;
 end loop;
 insert into rote_private.tuning(revision,payload,changed) values(old.revision+1,old.payload,patch);
 return jsonb_build_object('revision',old.revision+1,'values',old.payload);
end $$;
revoke all on function public.rote_dev_login(text,text),public.rote_dev_logout(text),public.rote_dev_save(text,bigint,jsonb),public.rote_balance(bigint,bigint) from public,anon,authenticated;
grant execute on function public.rote_dev_login(text,text),public.rote_dev_logout(text),public.rote_dev_save(text,bigint,jsonb) to anon;
grant execute on function public.rote_balance(bigint,bigint) to anon,authenticated;
alter table rote_private.parties add column if not exists balance_revision bigint not null default 0;
create or replace function rote_private.freeze_tuning() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if new.phase='battle' and new.fight is distinct from old.fight then
  select max(revision) into new.balance_revision from rote_private.tuning;
 end if;
 return new;
end $$;
revoke all on function rote_private.freeze_tuning() from public,anon,authenticated;
drop trigger if exists freeze_tuning on rote_private.parties;
create trigger freeze_tuning before update of fight on rote_private.parties for each row execute function rote_private.freeze_tuning();
commit;
