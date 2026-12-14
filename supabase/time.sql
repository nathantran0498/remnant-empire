-- Apply once after setup.sql. Safe to re-run. No scheduled jobs.
begin;
create or replace function public.rote_clock() returns bigint
language sql volatile set search_path=pg_catalog as $$
 select floor(extract(epoch from clock_timestamp())*1000)::bigint
$$;
revoke all on function public.rote_clock() from public;
grant execute on function public.rote_clock() to anon,authenticated;

-- Use the same atomic revision write for progress, daily credit and rewards.
create or replace function public.rote_check_time() returns trigger
language plpgsql set search_path=pg_catalog as $$
declare
 stamp timestamptz:=clock_timestamp();
 ms bigint:=floor(extract(epoch from stamp)*1000);
 today text:=to_char(stamp at time zone 'Asia/Ho_Chi_Minh','YYYY-MM-DD');
 prior jsonb:='{}';
 incoming jsonb:=new.save_data->'character';
 oldq jsonb; q jsonb; used int:=0; delta bigint;
 oldmap jsonb; timers jsonb; k text; existing bigint; requested bigint;
 prev jsonb; flow jsonb; cutoff bigint;
begin
 if tg_op='UPDATE' then prior:=old.save_data->'character';end if;
 oldq:=prior#>'{quests,entries,irrawaThreat}';
 q:=incoming#>'{quests,entries,irrawaThreat}';
 if oldq->>'dailyDay'=today then used:=coalesce((oldq->>'dailyCount')::int,0);end if;
 if q is null and oldq is not null then raise exception 'missing_daily_progress';end if;
 if q is not null then
  if tg_op='UPDATE' then
   delta:=coalesce((q->>'completed')::bigint,0)-coalesce((oldq->>'completed')::bigint,0);
   if delta not between 0 and 1 or used+delta>3 then raise exception 'daily_limit';end if;
   if delta=1 and (oldq->>'status' is distinct from 'ready' or
     coalesce((oldq->>'count')::int,0)<10 or coalesce((prior->>'level')::int,0)<10)
     then raise exception 'daily_not_ready';end if;
   used:=used+delta;
  end if;
  q:=q||jsonb_build_object('dailyDay',today,'dailyCount',used);
  incoming:=jsonb_set(incoming,'{quests,entries,irrawaThreat}',q);
 end if;

 -- Keep a running respawn deadline across saves. Bound old device-dated saves.
 oldmap:=coalesce(prior#>'{world,minibossRespawnAt}','{}');
 timers:=coalesce(incoming#>'{world,minibossRespawnAt}','{}');
 if jsonb_typeof(timers)='object' and jsonb_typeof(oldmap)='object' then
  for k in select jsonb_object_keys(oldmap||timers) loop
   existing:=coalesce((oldmap->>k)::bigint,0);
   requested:=coalesce((timers->>k)::bigint,0);
   if existing>ms and existing<=ms+600000 then
    timers:=jsonb_set(timers,array[k],to_jsonb(existing));
   elsif requested>ms then
    timers:=jsonb_set(timers,array[k],to_jsonb(least(requested,ms+600000)));
   end if;
  end loop;
  incoming:=jsonb_set(incoming,'{world,minibossRespawnAt}',timers);
 end if;

 -- Party timers are already checked by rote_party. Solo timers belong to one visit.
 if incoming#>>'{world,zoneId}'='dungeon-50-5-sewer' and incoming->>'tombParty' is null then
  flow:=incoming#>'{world,flow}';
  if prior#>>'{world,zoneId}'='dungeon-50-5-sewer' and prior->>'tombParty' is null
    and prior#>>'{world,seeds,dungeon-50-5-sewer}'=incoming#>>'{world,seeds,dungeon-50-5-sewer}' then
   prev:=prior#>'{world,flow}';
  end if;
  if flow is not null then
   cutoff:=coalesce((prev->>'deadline')::bigint,0);
   if cutoff>0 and cutoff<=ms and flow->>'done'='true' then raise exception 'panel_expired';end if;
   if (flow->>'deadline')::bigint>0 then
    flow:=jsonb_set(flow,'{deadline}',to_jsonb(least((flow->>'deadline')::bigint,ms+600000,
     case when cutoff>ms then cutoff end)));
   end if;
   if (flow->>'opens')::bigint>ms+2000 then flow:=jsonb_set(flow,'{opens}',to_jsonb(ms+2000));end if;
   incoming:=jsonb_set(incoming,'{world,flow}',flow);
  end if;
 end if;
 new.save_data:=new.save_data||jsonb_build_object('savedAt',stamp,'character',incoming);
 return new;
end $$;
revoke all on function public.rote_check_time() from public,anon,authenticated;
drop trigger if exists rote_time_guard on public.rote_saves;
create trigger rote_time_guard before insert or update of save_data on public.rote_saves
for each row execute function public.rote_check_time();
commit;
