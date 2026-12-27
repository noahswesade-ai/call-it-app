import type { Action } from '@/game/engine';
import type { SyncMessage } from './sync';

/**
 * How phones in a room talk to each other. The host publishes the game state;
 * everyone else sends actions to the host. Implementations:
 *  - supabaseTransport: real phones over the internet (needs Supabase keys)
 *  - broadcastTransport: several browser tabs on one computer (for testing on web)
 *  - none: practice mode with bots on a single phone
 */

/** Host → everyone: a full copy, a small update or a heartbeat (see sync.ts). */
export type StateMessage = SyncMessage;

export interface ActionMessage {
  action: Action;
  from: string;
  /** The round and screen the sender was looking at (stepKey in guard.ts). */
  at?: string;
}

export interface RoomTransport {
  readonly kind: 'supabase' | 'broadcast';
  publishState(msg: StateMessage): void;
  sendAction(msg: ActionMessage): void;
  /** Guests call this to ask the host to re-send the state (on join / reconnect). */
  requestState(): void;
  onState(cb: (msg: StateMessage) => void): void;
  onAction(cb: (msg: ActionMessage) => void): void;
  onStateRequest(cb: () => void): void;
  close(): void;
}
