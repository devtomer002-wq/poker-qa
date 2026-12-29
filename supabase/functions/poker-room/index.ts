// Supabase Edge Function: the only door to poker rooms.
// Deploy in a SEPARATE free Supabase project (never Tishrei):
//   supabase functions deploy poker-room --no-verify-jwt
// Secrets come from the platform: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
// Clients send POST JSON {op, ...}; ops: create/join/state/act/advice/start/reset-seat/next-hand.
// Realtime broadcast after each mutation carries ONLY {v: number} — no cards/names/amounts.
// @ts-nocheck Deno runtime
import { PokerRoomService, RoomError } from '../_shared/service.mjs';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL');
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

// Optimistic-concurrency store over PostgREST with the service role (bypasses RLS).
class SupabaseStore {
  headers = {
    apikey: SERVICE_KEY,
    Authorization: `Bearer ${SERVICE_KEY}`,
    'Content-Type': 'application/json',
  };
  async get(id) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/poker_rooms?id=eq.${encodeURIComponent(id)}&select=state`, { headers: this.headers });
    if (!res.ok) throw new Error('store read failed');
    const rows = await res.json();
    return rows[0]?.state ?? null;
  }
  async put(room, prevVersion) {
    if (prevVersion === null) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/poker_rooms`, {
        method: 'POST',
        headers: { ...this.headers, Prefer: 'return=representation' },
        body: JSON.stringify({ id: room.id, version: room.version, state: room }),
      });
      return res.ok;
    }
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/poker_rooms?id=eq.${encodeURIComponent(room.id)}&version=eq.${prevVersion}`,
      {
        method: 'PATCH',
        headers: { ...this.headers, Prefer: 'return=representation' },
        body: JSON.stringify({ version: room.version, state: room, updated_at: new Date().toISOString() }),
      },
    );
    if (!res.ok) return false;
    const rows = await res.json();
    return rows.length === 1;
  }
}

async function broadcastVersion(roomId, v) {
  try {
    await fetch(`${SUPABASE_URL}/realtime/v1/api/broadcast`, {
      method: 'POST',
      headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [{ topic: `poker-room-${roomId}`, event: 'v', payload: { v } }] }),
    });
  } catch { /* polling fallback covers it */ }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405);
  if (!SUPABASE_URL || !SERVICE_KEY) return json({ error: 'server not configured' }, 500);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
  const svc = new PokerRoomService({ store: new SupabaseStore() });
  const ops = {
    create: () => svc.createRoom(body),
    join: () => svc.joinRoom(body),
    state: () => svc.getState(body),
    act: () => svc.act(body),
    advice: () => svc.advice(body),
    start: () => svc.start(body),
    'reset-seat': () => svc.resetSeat(body),
    'next-hand': () => svc.controlNextHand(body),
  };
  if (!ops[body.op]) return json({ error: 'unknown op' }, 400);
  try {
    const result = await ops[body.op]();
    const state = result.state || result;
    if (state?.roomId && typeof state.v === 'number' && body.op !== 'advice' && (body.op !== 'state' || state.autoStartedNextHand)) {
      await broadcastVersion(state.roomId, state.v);
    }
    return json(result);
  } catch (e) {
    if (e instanceof RoomError) return json({ error: e.message, code: e.code }, e.status);
    console.error(e);
    return json({ error: 'שגיאת שרת' }, 500);
  }
});
