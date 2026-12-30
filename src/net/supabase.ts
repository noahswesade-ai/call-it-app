import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type RealtimeChannel, type SupabaseClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';
import { randomId } from '@/game/rng';
import { joiner, split } from './chunks';
import { setConnected } from './status';
import type { ActionMessage, RoomTransport, StateMessage } from './transport';

/**
 * Supabase is only used when its keys are set in `.env`
 * (EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY). Without them the
 * app still works in practice mode and, on the web, across browser tabs.
 */

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | undefined;

export function supabaseConfigured(): boolean {
  return !!url && !!anonKey;
}

export function getSupabase(): SupabaseClient | undefined {
  if (!supabaseConfigured()) return undefined;
  if (!client) {
    client = createClient(url!, anonKey!, {
      auth: {
        storage: AsyncStorage,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return client;
}

// Phones: refresh the login token while the app is open and pause when it's in the
// background, so a login never quietly expires (Supabase's React Native setup).
if (supabaseConfigured() && Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    const sb = getSupabase();
    if (!sb) return;
    if (state === 'active') void sb.auth.startAutoRefresh();
    else void sb.auth.stopAutoRefresh();
  });
}

/** A broken message from another phone must never crash this one. */
function quietly(f: () => void) {
  try {
    f();
  } catch (e) {
    if (__DEV__) console.warn('Ignored a bad room message', e);
  }
}

/**
 * Rooms this phone has open, or is still closing. Supabase hands out ONE channel per room code:
 * opening a room again while the old one is closing would return the old channel, which then
 * closes under the new game (the player saw the lobby but stayed on "Connecting…" and was never
 * in it). So a room is only opened again once the previous one is completely gone.
 */
const openRooms = new Map<string, () => Promise<void>>();

/** Room channel (encrypted connection to our own Supabase project): the host broadcasts state, guests broadcast actions. */
export function createSupabaseTransport(code: string): RoomTransport {
  const sb = getSupabase();
  if (!sb) throw new Error('Supabase is not configured');
  let stateCb: ((m: StateMessage) => void) | undefined;
  let actionCb: ((m: ActionMessage) => void) | undefined;
  let requestCb: (() => void) | undefined;
  const queue: { event: string; payload: unknown }[] = [];
  let ready = false;
  let wasReady = false;
  let closing: Promise<void> | undefined;
  let channel: RealtimeChannel | undefined;
  const stateParts = joiner();
  const actionParts = joiner();

  const setReady = (on: boolean) => {
    if (on !== ready) setConnected(on ? +1 : -1);
    ready = on;
  };

  const open = () => {
    if (closing) return;
    const ch = sb.channel(`room:${code}`, { config: { broadcast: { self: false, ack: false } } });
    channel = ch;
    ch.on('broadcast', { event: 'state' }, ({ payload }) => {
      const m = stateParts(payload);
      if (m !== undefined) quietly(() => stateCb?.(m as StateMessage));
    })
      .on('broadcast', { event: 'action' }, ({ payload }) => {
        const m = actionParts(payload);
        if (m !== undefined && m !== null) quietly(() => actionCb?.(m as ActionMessage));
      })
      .on('broadcast', { event: 'stateRequest' }, () => requestCb?.())
      .subscribe((status) => {
        if (closing || channel !== ch) return;
        if (status === 'SUBSCRIBED') {
          setReady(true);
          for (const m of queue.splice(0)) void ch.send({ type: 'broadcast', ...m });
          // Back after losing the connection: catch up on anything missed.
          if (wasReady) void ch.send({ type: 'broadcast', event: 'stateRequest', payload: {} });
          wasReady = true;
          return;
        }
        // Lost the connection; the client reconnects by itself, except after a full close.
        setReady(false);
        if (status === 'CLOSED') {
          channel = undefined;
          setTimeout(open, 1000);
        }
      });
  };

  const close = () => {
    closing ??= (async () => {
      setReady(false);
      if (channel) await sb.removeChannel(channel).catch(() => {});
      if (openRooms.get(code) === close) openRooms.delete(code);
    })();
    return closing;
  };

  const previous = openRooms.get(code);
  openRooms.set(code, close);
  if (previous) void previous().then(open);
  else open();

  const sendAll = (event: string, data: unknown) => {
    for (const w of split(data, randomId())) send(event, w);
  };

  const send = (event: string, payload: unknown) => {
    if (!ready || !channel) {
      // Heartbeats and old updates are worthless later; keep only the last few messages.
      if (queue.length > 20) queue.shift();
      queue.push({ event, payload });
    } else void channel.send({ type: 'broadcast', event, payload });
  };

  return {
    kind: 'supabase',
    publishState: (msg) => sendAll('state', msg),
    sendAction: (msg) => sendAll('action', msg),
    requestState: () => send('stateRequest', {}),
    onState: (cb) => {
      stateCb = cb;
    },
    onAction: (cb) => {
      actionCb = cb;
    },
    onStateRequest: (cb) => {
      requestCb = cb;
    },
    close: () => void close(),
  };
}
