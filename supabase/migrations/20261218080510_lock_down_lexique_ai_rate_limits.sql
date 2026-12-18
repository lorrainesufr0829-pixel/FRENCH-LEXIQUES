-- Atomic, server-only rate limiting for the LEXIQUE AI gateway.
create table if not exists public.lexique_ai_rate_limits (
  bucket_key text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 0)
);

alter table public.lexique_ai_rate_limits enable row level security;
revoke all on table public.lexique_ai_rate_limits from public, anon, authenticated;
grant all on table public.lexique_ai_rate_limits to service_role;

create or replace function public.lexique_ai_consume_rate_limit(
  p_bucket_key text,
  p_limit integer,
  p_window_seconds integer
)
returns table (allowed boolean, retry_after_seconds integer, request_count integer)
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_started timestamptz;
  v_count integer;
begin
  if p_bucket_key is null or length(p_bucket_key) < 32 or length(p_bucket_key) > 128
     or p_limit < 1 or p_limit > 10000
     or p_window_seconds < 1 or p_window_seconds > 86400 then
    raise exception 'Invalid rate limit parameters';
  end if;

  insert into public.lexique_ai_rate_limits as current_bucket
    (bucket_key, window_started_at, request_count)
  values (p_bucket_key, v_now, 1)
  on conflict (bucket_key) do update
    set window_started_at = case
          when current_bucket.window_started_at <= v_now - make_interval(secs => p_window_seconds)
          then v_now else current_bucket.window_started_at end,
        request_count = case
          when current_bucket.window_started_at <= v_now - make_interval(secs => p_window_seconds)
          then 1 else current_bucket.request_count + 1 end
  returning current_bucket.window_started_at, current_bucket.request_count
    into v_started, v_count;

  delete from public.lexique_ai_rate_limits
  where window_started_at < v_now - interval '2 days';

  return query select
    (v_count <= p_limit),
    case when v_count <= p_limit then 0
      else greatest(1, ceil(extract(epoch from (v_started + make_interval(secs => p_window_seconds) - v_now)))::integer)
    end,
    v_count;
end;
$$;

revoke all on function public.lexique_ai_consume_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.lexique_ai_consume_rate_limit(text, integer, integer) to service_role;
