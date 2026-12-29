-- Poker-with-a-friend rooms. SEPARATE Supabase project (free), never the Tishrei project.
-- Authoritative room state (deck, hole cards, token hashes) lives only in this table.
-- RLS is enabled with NO policies: anon/authenticated clients get nothing directly.
-- Only the Edge Function (service_role) reads/writes. Realtime broadcast carries {v} only.
create table if not exists public.poker_rooms (
  id text primary key,
  version integer not null default 0,
  state jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.poker_rooms enable row level security;
-- Intentionally no policies: direct table/RPC access from clients is closed.

revoke all on public.poker_rooms from anon, authenticated;
grant select, insert, update, delete on public.poker_rooms to service_role;

-- Optional cleanup of abandoned rooms (run manually or via pg_cron if enabled):
-- delete from public.poker_rooms where updated_at < now() - interval '7 days';
