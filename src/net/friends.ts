import type { AvatarLoadout } from '@/game/types';
import { getSupabase } from './supabase';

/**
 * Friends, invites, friend stats and friend gifts. All of it lives on the server
 * (supabase/migrations/0005_friends.sql) and is only for players with an account.
 * Every call goes through a server function that checks the two players really are friends.
 */

export interface Friend {
  id: string;
  name: string;
  avatar: AvatarLoadout;
  premium: boolean;
  games: number;
  wins: number;
  /** When I can next send the free daily gift (undefined = now). */
  dailyReadyAt?: number;
  /** When I can next send the ad gift (undefined = now). */
  adReadyAt?: number;
}

export interface FriendRequest {
  id: number;
  fromId: string;
  name: string;
  avatar: AvatarLoadout;
}

export interface Invite {
  id: number;
  roomCode: string;
  fromName: string;
  fromAvatar: AvatarLoadout;
}

export interface PlayerStats {
  games: number;
  wins: number;
  podiums: number;
  points: number;
  correctCalls: number;
  bestPoints: number;
}

export interface HeadToHead {
  gamesTogether: number;
  myWins: number;
  theirWins: number;
  ties: number;
}

/** Coins per friend gift (free once a day per friend, then once more for watching an ad). */
export const FRIEND_GIFT_COINS = 100;

const sb = () => {
  const c = getSupabase();
  if (!c) throw new Error('Accounts are not connected');
  return c;
};
const time = (v: unknown) => (typeof v === 'string' ? Date.parse(v) : undefined);
const avatarOf = (v: unknown): AvatarLoadout => (v && typeof v === 'object' && 'animal' in (v as object) ? (v as AvatarLoadout) : { animal: 'dog' });

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  const { data, error } = await sb().rpc(fn, args);
  if (error) throw new Error(error.message);
  return data as T;
}

export async function myFriendCode(): Promise<string | undefined> {
  return (await rpc<string | null>('my_friend_code')) ?? undefined;
}

export async function listFriends(): Promise<Friend[]> {
  const rows = await rpc<Record<string, unknown>[]>('my_friends');
  return (rows ?? []).map((r) => ({
    id: String(r.friend_id),
    name: String(r.name || 'Player'),
    avatar: avatarOf(r.avatar),
    premium: !!r.premium,
    games: Number(r.games ?? 0),
    wins: Number(r.wins ?? 0),
    dailyReadyAt: time(r.daily_ready_at),
    adReadyAt: time(r.ad_ready_at),
  }));
}

export interface FriendStatus {
  id: string;
  name: string;
  avatar: AvatarLoadout;
  premium: boolean;
  online: boolean;
  /** In the middle of a game right now (so not free for an invite). */
  inGame: boolean;
}

/** Tells the server I'm here, and returns my friends with who's online. */
export async function friendsOnline(playing: boolean): Promise<FriendStatus[]> {
  const rows = await rpc<Record<string, unknown>[]>('friends_online', { playing });
  return (rows ?? []).map((r) => ({ id: String(r.friend_id), name: String(r.name || 'Player'), avatar: avatarOf(r.avatar), premium: !!r.premium, online: !!r.online, inGame: !!r.in_game }));
}

export async function goOffline(): Promise<void> {
  await rpc('go_offline');
}

export async function listRequests(): Promise<FriendRequest[]> {
  const rows = await rpc<Record<string, unknown>[]>('my_friend_requests');
  return (rows ?? []).map((r) => ({ id: Number(r.request_id), fromId: String(r.from_id), name: String(r.name || 'Player'), avatar: avatarOf(r.avatar) }));
}

export type AddFriendResult = 'sent' | 'accepted' | 'already_friends' | 'not_found' | 'self' | 'blocked';
export async function addFriend(by: { code?: string; accountId?: string }): Promise<AddFriendResult> {
  return rpc<AddFriendResult>('send_friend_request', { code: by.code ?? null, target: by.accountId ?? null });
}

export async function respondToRequest(id: number, accept: boolean): Promise<void> {
  await rpc('respond_friend_request', { request_id: id, accept });
}

export async function removeFriend(id: string): Promise<void> {
  await rpc('remove_friend', { friend: id });
}

/** Ends the friendship and stops requests, invites and gifts both ways (0010_blocking.sql). */
export async function blockPlayer(id: string): Promise<void> {
  await rpc('block_player', { target: id });
}

export async function unblockPlayer(id: string): Promise<void> {
  await rpc('unblock_player', { target: id });
}

export async function playerStats(id: string): Promise<PlayerStats> {
  const rows = await rpc<Record<string, unknown>[]>('player_stats', { player: id });
  const r = rows?.[0] ?? {};
  return {
    games: Number(r.games ?? 0),
    wins: Number(r.wins ?? 0),
    podiums: Number(r.podiums ?? 0),
    points: Number(r.points ?? 0),
    correctCalls: Number(r.correct_calls ?? 0),
    bestPoints: Number(r.best_points ?? 0),
  };
}

export async function headToHead(friendId: string): Promise<HeadToHead> {
  const rows = await rpc<Record<string, unknown>[]>('head_to_head', { friend: friendId });
  const r = rows?.[0] ?? {};
  return { gamesTogether: Number(r.games_together ?? 0), myWins: Number(r.my_wins ?? 0), theirWins: Number(r.their_wins ?? 0), ties: Number(r.ties ?? 0) };
}

export type InviteResult = 'sent' | 'already_invited' | 'not_friends';
export async function inviteFriend(friendId: string, roomCode: string): Promise<InviteResult> {
  return rpc<InviteResult>('invite_friend', { friend: friendId, code: roomCode });
}

export async function pendingInvites(): Promise<Invite[]> {
  const rows = await rpc<Record<string, unknown>[]>('my_invites');
  return (rows ?? []).map((r) => ({ id: Number(r.id), roomCode: String(r.room_code), fromName: String(r.from_name || 'A friend'), fromAvatar: avatarOf(r.from_avatar) }));
}

export async function markInviteSeen(id: number): Promise<void> {
  await rpc('mark_invite_seen', { invite_id: id });
}

export type GiftResult = 'sent' | 'wait' | 'not_friends';
export async function sendFriendGift(friendId: string, viaAd: boolean): Promise<GiftResult> {
  return rpc<GiftResult>('send_friend_gift', { friend: friendId, via_ad: viaAd });
}

/** Saves one finished real game to this account's history (for stats and head-to-head). */
export async function recordGameResult(r: { gameId: string; userId: string; rank: number; points: number; won: boolean; correctCalls: number; playerCount: number }) {
  const { error } = await sb()
    .from('game_results')
    .upsert(
      { game_id: r.gameId, user_id: r.userId, rank: r.rank, points: r.points, won: r.won, correct_calls: r.correctCalls, player_count: r.playerCount },
      { onConflict: 'game_id,user_id', ignoreDuplicates: true },
    );
  if (error) throw new Error(error.message);
}

export type Friendship = 'self' | 'friends' | 'sent' | 'received' | 'none';
export interface PlayerCard {
  name: string;
  avatar: AvatarLoadout;
  games: number;
  wins: number;
  podiums: number;
  bestPoints: number;
  memberSince?: number;
  friendship: Friendship;
}

/** The quick overview shown when you tap a logged-in player in a lobby or the players list. */
export async function playerCard(accountId: string): Promise<PlayerCard | undefined> {
  const rows = await rpc<Record<string, unknown>[]>('player_card', { player: accountId });
  const r = rows?.[0];
  if (!r) return undefined;
  return {
    name: String(r.name || 'Player'),
    avatar: avatarOf(r.avatar),
    games: Number(r.games ?? 0),
    wins: Number(r.wins ?? 0),
    podiums: Number(r.podiums ?? 0),
    bestPoints: Number(r.best_points ?? 0),
    memberSince: time(r.member_since),
    friendship: (r.friendship as Friendship) ?? 'none',
  };
}

/** Calls `onChange` the moment someone sends this account a friend request (Supabase Realtime). */
export function subscribeToFriendRequests(userId: string, onChange: () => void): () => void {
  const c = getSupabase();
  if (!c) return () => {};
  const ch = c
    .channel(`friend-requests:${userId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'friend_requests', filter: `to_id=eq.${userId}` }, () => onChange())
    .subscribe();
  return () => {
    void c.removeChannel(ch);
  };
}

/** Calls `onInvite` the moment a friend invites this account (Supabase Realtime). */
export function subscribeToInvites(userId: string, onInvite: () => void): () => void {
  const c = getSupabase();
  if (!c) return () => {};
  const ch = c
    .channel(`invites:${userId}`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'room_invites', filter: `to_id=eq.${userId}` }, () => onInvite())
    .subscribe();
  return () => {
    void c.removeChannel(ch);
  };
}

export type PromoResult = 'ok' | 'not_found' | 'expired' | 'used_up' | 'already_used' | 'too_many';
/**
 * Redeems a promo code made by the owner (create_promo in the Commands tab). The coins and/or
 * Premium arrive as a gift, collected straight after with account.claimGifts().
 */
export async function redeemPromo(code: string): Promise<{ result: PromoResult; coins: number; premium: boolean }> {
  const rows = await rpc<Record<string, unknown>[]>('redeem_promo', { promo: code.trim().toUpperCase() });
  const r = rows?.[0] ?? {};
  return { result: (r.result as PromoResult) ?? 'not_found', coins: Number(r.coins ?? 0), premium: !!r.premium };
}
