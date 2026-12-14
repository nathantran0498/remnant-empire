-- Install after setup.sql and friends.sql. Existing friendships use player UUIDs.
begin;
create or replace function rote_private.change_handle() returns trigger
language plpgsql security definer set search_path='' as $$
declare
 nickname text:=normalize(new.save_data#>>'{character,name}');
 previous text;
 candidate text;
 start_at int:=floor(random()*10000);
 cards int:=coalesce((old.save_data#>>'{character,gifts,rename}')::int,0);
begin
 if nickname is null or nickname<>btrim(nickname) or length(nickname) not between 2 and 24
    or nickname ~ '[#[:cntrl:]<>]' or cards<1
    or (new.save_data#>>'{character,gifts,rename}')::int is distinct from cards-1
 then raise exception 'invalid_rename'; end if;
 select handle into strict previous from rote_private.players where player=new.user_id for update;
 for i in 0..9999 loop
  candidate:=nickname||'#'||lpad(((start_at+i)%10000)::text,4,'0');
  continue when right(candidate,4)=right(previous,4);
  begin
   update rote_private.players set handle=candidate where player=new.user_id;
   return new;
  exception when unique_violation then continue;
  end;
 end loop;
 raise exception 'no_free_tag';
end $$;
revoke all on function rote_private.change_handle() from public,anon,authenticated;
drop trigger if exists rote_change_handle on public.rote_saves;
create trigger rote_change_handle after update of save_data on public.rote_saves
 for each row when ((old.save_data#>>'{character,name}') is distinct from (new.save_data#>>'{character,name}'))
 execute function rote_private.change_handle();

create or replace function public.rote_rename(nickname text,expected_revision bigint)
returns jsonb language plpgsql security definer set search_path='' as $$
declare v bigint;
begin
 update public.rote_saves
 set save_data=jsonb_set(jsonb_set(save_data,'{character,name}',to_jsonb(normalize(nickname))),
  '{character,gifts,rename}',to_jsonb((save_data#>>'{character,gifts,rename}')::int-1))
 where user_id=auth.uid() and revision=expected_revision
  and (save_data#>>'{character,gifts,rename}')::int>0
  and normalize(nickname)<>normalize(save_data#>>'{character,name}')
 returning revision into v;
 if not found then raise exception 'rename_unavailable';end if;
 return jsonb_build_object('revision',v,'handle',(select handle from rote_private.players where player=auth.uid()));
end $$;
revoke all on function public.rote_rename(text,bigint) from public,anon;
grant execute on function public.rote_rename(text,bigint) to authenticated;
commit;
