-- Per-user daily AI quota, independent from the OpenAI API key.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table if not exists private.shema_ai_usage_daily (
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_day date not null,
  request_count integer not null default 0 check (request_count >= 0),
  input_chars integer not null default 0 check (input_chars >= 0),
  primary key (user_id, usage_day)
);
revoke all on table private.shema_ai_usage_daily from public, anon, authenticated;

create or replace function private.consume_shema_ai_quota(p_input_chars integer)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, private
as $$
declare
  v_user_id uuid := auth.uid();
  v_requests integer;
  v_chars integer;
begin
  if v_user_id is null then raise exception 'authentication_required'; end if;
  if p_input_chars is null or p_input_chars < 1 or p_input_chars > 12000 then raise exception 'invalid_input_size'; end if;
  insert into private.shema_ai_usage_daily(user_id, usage_day, request_count, input_chars)
  values (v_user_id, (now() at time zone 'UTC')::date, 1, p_input_chars)
  on conflict (user_id, usage_day) do update
    set request_count = private.shema_ai_usage_daily.request_count + 1,
        input_chars = private.shema_ai_usage_daily.input_chars + excluded.input_chars
    where private.shema_ai_usage_daily.request_count < 25
      and private.shema_ai_usage_daily.input_chars + excluded.input_chars <= 50000
  returning request_count, input_chars into v_requests, v_chars;
  if not found then return jsonb_build_object('allowed', false, 'requests_limit', 25, 'input_chars_limit', 50000); end if;
  return jsonb_build_object('allowed', true, 'requests_used', v_requests, 'requests_limit', 25, 'input_chars_used', v_chars, 'input_chars_limit', 50000);
end;
$$;
revoke all on function private.consume_shema_ai_quota(integer) from public, anon;
grant execute on function private.consume_shema_ai_quota(integer) to authenticated;

create or replace function public.consume_shema_ai_quota(p_input_chars integer)
returns jsonb language sql security invoker
set search_path = pg_catalog, public, private
as $$ select private.consume_shema_ai_quota(p_input_chars); $$;
revoke all on function public.consume_shema_ai_quota(integer) from public, anon;
grant execute on function public.consume_shema_ai_quota(integer) to authenticated;
