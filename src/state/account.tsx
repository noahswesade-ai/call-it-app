import { mergeBlocked } from '@/net/blocks';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { router, usePathname } from 'expo-router';
import { launch } from './launch';
import { getSupabase, supabaseConfigured } from '@/net/supabase';
import { randomId } from '@/game/rng';
import { KEY as PROFILE_KEY, useProfile, type Profile } from './profile';

/**
 * Accounts: sign up / log in with email and password, so a player's profile (name,
 * avatar, coins, items, stats, "My questions") is saved and follows them to any phone.
 *
 * Where it's saved:
 *  - With Supabase connected (EXPO_PUBLIC_SUPABASE_URL / _ANON_KEY set, and
 *    supabase/migrations/0002_accounts.sql run): Supabase Auth holds the login; the name
 *    and avatar go in `profiles` (other players see them) and the rest of the profile in
 *    `profile_data`, which only its owner can read.
 *  - Without it (play-test link, local testing): accounts are saved on this phone only,
 *    so the whole flow can be tried before the server exists. The login screen says so.
 *
 * Players who skip signing in are "guests": their profile lives on the phone only.
 */

export type AccountMode = 'cloud' | 'local';
export interface AccountUser {
  id: string;
  email: string;
}

export type AuthResult = { ok: true; needsConfirm?: boolean } | { ok: false; error: string };

interface AccountApi {
  mode: AccountMode;
  loaded: boolean;
  user: AccountUser | null;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  logIn: (email: string, password: string) => Promise<AuthResult>;
  resetPassword: (email: string) => Promise<AuthResult>;
  logOut: () => Promise<void>;
  deleteAccount: () => Promise<AuthResult>;
  /** A gift just collected (Premium and/or coins given from the dashboard), to announce. */
  gift?: Gift;
  dismissGift: () => void;
  /** Collect waiting gifts now (after redeeming a promo code). */
  claimGifts: () => Promise<void>;
}

/** What a collected gift changed: coins added, Premium switched on (true) or off (false). */
export interface Gift {
  coins: number;
  premium?: boolean;
  /** Friends who sent coins in this batch (from friend gifts). */
  fromFriends?: string[];
}

const Ctx = createContext<AccountApi | null>(null);

// ---------- Local (on-this-phone) accounts, for play-testing without a server ----------
const LOCAL_ACCOUNTS = 'underdog.localAccounts.v1';
// One login per profile slot (the web preview's ?as=<name> test tabs each get their own).
const LOCAL_SESSION = `underdog.localSession.v1${PROFILE_KEY.slice('callit.profile.v1'.length)}`;
type LocalAccount = { id: string; hash: string; data?: Partial<Profile> };

/** Set from log-in until the account's saved profile has arrived, even if the app is closed in between. */
const PULL_KEY = `underdog.pull.v1${PROFILE_KEY.slice('callit.profile.v1'.length)}`;

async function readLocal(): Promise<Record<string, LocalAccount>> {
  try {
    return JSON.parse((await AsyncStorage.getItem(LOCAL_ACCOUNTS)) ?? '{}');
  } catch {
    return {};
  }
}
const writeLocal = (all: Record<string, LocalAccount>) => AsyncStorage.setItem(LOCAL_ACCOUNTS, JSON.stringify(all));
const hashPassword = (email: string, password: string) => Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `underdog:${email}:${password}`);

/** When this device last saved the account's profile, to notice that another one saved since. */
const SAVED_KEY = `underdog.savedAt.v1${PROFILE_KEY.slice('callit.profile.v1'.length)}`;

/** The user saved with the last login (Supabase's own storage key), for offline starts. */
async function savedSessionUser(): Promise<{ id: string; email?: string } | undefined> {
  try {
    const ref = new URL(process.env.EXPO_PUBLIC_SUPABASE_URL ?? '').hostname.split('.')[0];
    const raw = await AsyncStorage.getItem(`sb-${ref}-auth-token`);
    const user = raw ? (JSON.parse(raw)?.user as { id: string; email?: string } | undefined) : undefined;
    return user?.id ? user : undefined;
  } catch {
    return undefined;
  }
}

/** Did another device save this account's profile after this one last did? Offline or unsure: no. */
async function savedElsewhere(id: string): Promise<boolean> {
  try {
    const mine = Date.parse((await AsyncStorage.getItem(SAVED_KEY)) ?? '');
    if (!mine) return false;
    const { data, error } = await getSupabase()!.from('profile_data').select('updated_at').eq('user_id', id).maybeSingle();
    return !error && !!data?.updated_at && Date.parse(data.updated_at) > mine;
  } catch {
    return false;
  }
}

/**
 * Where the links in confirmation and password-reset emails go: the Underdog page at
 * <web address>/confirmed (src/app/confirmed.tsx). This address must also be in Supabase's
 * list of allowed redirect URLs (supabase/SETUP.md).
 */
export const WEB_URL = String(process.env.EXPO_PUBLIC_WEB_URL || 'https://noahswesade-ai.github.io/call-it-app').replace(/\/$/, '');
export const authLinkUrl = () => `${WEB_URL}/confirmed`;

// ---------- Shared checks and friendly errors ----------
export const normEmail = (e: string) => e.trim().toLowerCase();
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normEmail(e));
export const PASSWORD_MIN = 8;

function friendly(message: string | undefined): string {
  const m = (message ?? '').toLowerCase();
  if (m.includes('banned')) return 'This account has been banned. If you think this is a mistake, contact support.';
  if (m.includes('invalid login')) return 'That email and password don’t match.';
  if (m.includes('already registered') || m.includes('already exists')) return 'There’s already an account with this email. Log in instead.';
  if (m.includes('email not confirmed')) return 'Confirm your email first (check your inbox), then log in.';
  if (m.includes('password')) return `Passwords need at least ${PASSWORD_MIN} characters.`;
  if (m.includes('rate limit')) return 'Too many tries. Wait a minute and try again.';
  if (m.includes('network') || m.includes('fetch')) return 'No connection. Check your internet and try again.';
  return 'Something went wrong. Please try again.';
}

/** What's saved to the account: the whole profile except settings that belong to this phone. */
function toCloud(p: Profile): Partial<Profile> {
  const { soundOn: _s, hapticsOn: _h, musicOn: _m, reviewAskedAt: _r, ...rest } = p;
  return rest;
}

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const mode: AccountMode = supabaseConfigured() ? 'cloud' : 'local';
  const { profile, loaded: profileLoaded, replaceProfile, resetProfile, update, addTokens } = useProfile();
  const [gift, setGift] = useState<Gift>();
  const [user, setUser] = useState<AccountUser | null>(null);
  const [loaded, setLoaded] = useState(false);
  // After a fresh log-in, the account's saved profile replaces this phone's one (or, for
  // a brand-new account, this phone's profile is uploaded). Until then nothing is saved.
  const [synced, setSynced] = useState(false);
  const pendingPull = useRef(false);
  /** Counts pulls asked for after the start (another device saved something newer). */
  const [pulls, setPulls] = useState(0);
  /** The account this device is in step with (or fetching). */
  const knownUser = useRef<string | undefined>(undefined);
  /**
   * Logged in, however it happened (this screen, an email link, another browser tab). A new
   * account on this device always fetches its saved profile BEFORE anything is saved, or this
   * device's guest profile would replace the account's coins and Premium.
   */
  const enter = useCallback((u: AccountUser) => {
    if (knownUser.current !== u.id) {
      knownUser.current = u.id;
      pendingPull.current = true;
      setSynced(false);
    }
    setUser((old) => (old?.id === u.id && old.email === u.email ? old : u));
  }, []);
  const leave = useCallback(() => {
    knownUser.current = undefined;
    setUser(null);
  }, []);
  /** True while this phone logs itself out (vs. the account being banned or deleted). */
  const selfLogout = useRef(false);
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  pathRef.current = pathname;
  const resetRef = useRef(resetProfile);
  resetRef.current = resetProfile;

  /** The account was banned or deleted elsewhere: back to a guest, on the log in screen. */
  const kickOut = useCallback((reason: 'banned' | 'loggedout') => {
    resetRef.current();
    launch.authDone = false;
    // Never pull anyone out of a game in progress; they land on log in afterwards.
    if (pathRef.current !== '/room') router.replace({ pathname: '/login', params: { reason } });
  }, []);

  // ----- Restore the session on app start -----
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (mode === 'cloud') {
        const sb = getSupabase()!;
        // The login is saved on the phone (AsyncStorage) and restored here, so players
        // stay logged in until they log out. If the phone is offline and the access token
        // has expired, the saved login is still used; it refreshes once back online.
        const { data } = await sb.auth.getSession().catch(() => ({ data: { session: null } }));
        const u = data.session?.user ?? (await savedSessionUser());
        // Closed before the saved profile arrived last time: fetch it now, before saving anything.
        const waiting = !!u && (await AsyncStorage.getItem(PULL_KEY).catch(() => null)) === u.id;
        if (waiting) pendingPull.current = true;
        if (!cancelled && u) {
          knownUser.current = u.id;
          setUser({ id: u.id, email: u.email ?? '' });
        }
        sb.auth.onAuthStateChange((event, session) => {
          const su = session?.user;
          if (su) enter({ id: su.id, email: su.email ?? '' });
          // Only an actual log-out (or deleted account) logs the player out, never a
          // failed refresh while offline.
          else if (event === 'SIGNED_OUT') {
            leave();
            if (!selfLogout.current) kickOut('loggedout');
            selfLogout.current = false;
          }
        });
      } else {
        const email = await AsyncStorage.getItem(LOCAL_SESSION);
        const acc = email ? (await readLocal())[email] : undefined;
        if (!cancelled && email && acc) {
          knownUser.current = acc.id;
          setUser({ id: acc.id, email });
        }
      }
      if (!cancelled) {
        setLoaded(true);
        if (pendingPull.current) return;
        // Same phone as last time: its profile is the newest copy, so it's what gets saved.
        // Unless the account was used somewhere else since (the website, another phone).
        const known = knownUser.current;
        if (mode === 'cloud' && known && (await savedElsewhere(known))) {
          if (cancelled || knownUser.current !== known) return;
          pendingPull.current = true;
          setPulls((n) => n + 1);
        } else if (!cancelled && !pendingPull.current) setSynced(true);
      }
    })().catch(() => setLoaded(true));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const loadSaved = useCallback(
    async (u: AccountUser): Promise<Partial<Profile> | undefined> => {
      if (mode === 'cloud') {
        const { data, error } = await getSupabase()!.from('profile_data').select('data').eq('user_id', u.id).maybeSingle();
        if (error) throw new Error(error.message);
        const d = (data?.data ?? undefined) as Partial<Profile> | undefined;
        return d && Object.keys(d).length ? d : undefined;
      }
      return (await readLocal())[u.email]?.data;
    },
    [mode],
  );

  const save = useCallback(
    async (u: AccountUser, p: Profile) => {
      const data = toCloud(p);
      if (mode === 'cloud') {
        const sb = getSupabase()!;
        const now = new Date().toISOString();
        // Public part (seen by other players) and the private rest (only this player).
        await sb.from('profiles').upsert({ id: u.id, name: p.name, avatar: p.avatar, games_played: p.gamesPlayed, games_won: p.gamesWon, updated_at: now });
        const r = await sb.from('profile_data').upsert({ user_id: u.id, data, updated_at: now });
        if (!r.error) await AsyncStorage.setItem(SAVED_KEY, now).catch(() => {});
      } else {
        const all = await readLocal();
        if (all[u.email]) {
          all[u.email].data = data;
          await writeLocal(all);
        }
      }
    },
    [mode],
  );

  // ----- After logging in: bring in the account's saved profile -----
  useEffect(() => {
    if (!user || !pendingPull.current || !profileLoaded) return;
    pendingPull.current = false;
    let cancelled = false;
    (async () => {
      await AsyncStorage.setItem(PULL_KEY, user.id).catch(() => {});
      // "Couldn't load it" is not "there's nothing saved": keep trying, and save nothing until
      // it's here, or a bad connection at log-in would replace the account with an empty profile.
      let saved: Partial<Profile> | undefined;
      for (let wait = 1000; ; wait = Math.min(wait * 2, 30_000)) {
        try {
          saved = await loadSaved(user);
          break;
        } catch {
          await new Promise((r) => setTimeout(r, wait));
        }
        if (cancelled) return;
      }
      if (cancelled) return;
      // This device keeps its own player id: logging in while in a room mustn't turn the player
      // into someone else (or give two devices in one room the same id).
      if (saved) replaceProfile({ ...profile, ...saved, id: profile.id, blocked: mergeBlocked(saved.blocked, profile.blocked), soundOn: profile.soundOn, hapticsOn: profile.hapticsOn, musicOn: profile.musicOn } as Profile);
      else await save(user, profile).catch(() => {});
      await AsyncStorage.removeItem(PULL_KEY).catch(() => {});
      setSynced(true);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, profileLoaded, pulls]);

  // ----- While logged in: keep the account's copy up to date (debounced) -----
  useEffect(() => {
    if (!user || !synced || !profileLoaded) return;
    const t = setTimeout(() => void save(user, profile).catch(() => {}), 1500);
    return () => clearTimeout(t);
  }, [user, synced, profileLoaded, profile, save]);

  // ----- Gifts: Premium or coins given from the dashboard (supabase/migrations/0003_gifts.sql) -----
  const claiming = useRef(false);
  const claimGifts = useCallback(async () => {
    if (mode !== 'cloud' || !user || claiming.current) return;
    claiming.current = true;
    try {
      // Banned since last time? Log out on this phone straight away.
      const st = await getSupabase()!.rpc('my_status');
      if (!st.error && Array.isArray(st.data) && st.data[0]?.banned) {
        selfLogout.current = true;
        await getSupabase()!.auth.signOut({ scope: 'local' }).catch(() => {});
        leave();
        kickOut('banned');
        return;
      }
      // Developer account? (0007_developers.sql). No answer leaves things as they were.
      const dev = await getSupabase()!.rpc('am_i_developer');
      if (!dev.error && typeof dev.data === 'boolean') update({ developer: dev.data });
      const { data, error } = await getSupabase()!.rpc('claim_my_gifts');
      // Premium as the owner last set it (0011_premium_everywhere.sql), whichever device
      // collected the gift. Developers switch their own.
      const prem = dev.data === true ? null : await getSupabase()!.rpc('my_premium');
      if (prem && !prem.error && typeof prem.data === 'boolean') update({ premium: prem.data });
      if (error || !Array.isArray(data) || data.length === 0) return;
      const rows = data as { premium: boolean | null; coins: number; note?: string | null }[];
      const fromFriends = rows.map((r) => r.note ?? '').filter((n) => n.startsWith('friend:')).map((n) => n.slice(7));
      const coins = rows.reduce((n, r) => n + (r.coins ?? 0), 0);
      const lastPremium = [...rows].reverse().find((r) => r.premium !== null)?.premium ?? undefined;
      if (coins) addTokens(coins);
      if (lastPremium !== undefined) update({ premium: lastPremium });
      if (coins !== 0 || lastPremium !== undefined) setGift({ coins, premium: lastPremium, fromFriends: fromFriends.length ? fromFriends : undefined });
    } catch {
      // Try again next time the app opens.
    } finally {
      claiming.current = false;
    }
  }, [mode, user, addTokens, update, kickOut, leave]);

  // Collect on open / log-in (once this phone's profile and the account are in step),
  // and whenever the app comes back to the foreground.
  useEffect(() => {
    if (user && synced && profileLoaded) void claimGifts();
  }, [user, synced, profileLoaded, claimGifts]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => {
      if (st === 'active') void claimGifts();
    });
    return () => sub.remove();
  }, [claimGifts]);

  const signUp = useCallback(
    async (rawEmail: string, password: string): Promise<AuthResult> => {
      const email = normEmail(rawEmail);
      if (!validEmail(email)) return { ok: false, error: 'Enter a valid email address.' };
      if (password.length < PASSWORD_MIN) return { ok: false, error: `Passwords need at least ${PASSWORD_MIN} characters.` };
      if (mode === 'cloud') {
        const { data, error } = await getSupabase()!.auth.signUp({ email, password, options: { data: { name: profile.name }, emailRedirectTo: authLinkUrl() } });
        if (error) return { ok: false, error: friendly(error.message) };
        // Supabase sends a confirmation email first when "Confirm email" is on.
        if (!data.session) return { ok: true, needsConfirm: true };
        enter({ id: data.user!.id, email });
        return { ok: true };
      }
      const all = await readLocal();
      if (all[email]) return { ok: false, error: friendly('already registered') };
      const acc: LocalAccount = { id: randomId(), hash: await hashPassword(email, password) };
      all[email] = acc;
      await writeLocal(all);
      await AsyncStorage.setItem(LOCAL_SESSION, email);
      enter({ id: acc.id, email });
      return { ok: true };
    },
    [mode, profile.name, enter],
  );

  const logIn = useCallback(
    async (rawEmail: string, password: string): Promise<AuthResult> => {
      const email = normEmail(rawEmail);
      if (!validEmail(email)) return { ok: false, error: 'Enter a valid email address.' };
      if (!password) return { ok: false, error: 'Enter your password.' };
      if (mode === 'cloud') {
        const { data, error } = await getSupabase()!.auth.signInWithPassword({ email, password });
        if (error) return { ok: false, error: friendly(error.message) };
        enter({ id: data.user.id, email });
        return { ok: true };
      }
      const acc = (await readLocal())[email];
      if (!acc || acc.hash !== (await hashPassword(email, password))) return { ok: false, error: friendly('invalid login') };
      await AsyncStorage.setItem(LOCAL_SESSION, email);
      enter({ id: acc.id, email });
      return { ok: true };
    },
    [mode, enter],
  );

  const resetPassword = useCallback(
    async (rawEmail: string): Promise<AuthResult> => {
      const email = normEmail(rawEmail);
      if (!validEmail(email)) return { ok: false, error: 'Enter your email address first.' };
      if (mode === 'local') return { ok: false, error: 'Password reset works once the account server is connected.' };
      const { error } = await getSupabase()!.auth.resetPasswordForEmail(email, { redirectTo: authLinkUrl() });
      return error ? { ok: false, error: friendly(error.message) } : { ok: true };
    },
    [mode],
  );

  const logOut = useCallback(async () => {
    if (user && synced) await save(user, profile).catch(() => {});
    selfLogout.current = true;
    // Only here: logging out in a browser doesn't log the player out of the app.
    if (mode === 'cloud') await getSupabase()!.auth.signOut({ scope: 'local' }).catch(() => {});
    else await AsyncStorage.removeItem(LOCAL_SESSION);
    leave();
    // The account keeps its profile; this phone starts again as a guest.
    resetProfile();
  }, [mode, user, synced, profile, save, resetProfile, leave]);

  const deleteAccount = useCallback(async (): Promise<AuthResult> => {
    if (!user) return { ok: false, error: 'Not logged in.' };
    if (mode === 'cloud') {
      // Server function (0002_accounts.sql) that deletes the login and its profile.
      const { error } = await getSupabase()!.rpc('delete_my_account');
      if (error) return { ok: false, error: friendly(error.message) };
      selfLogout.current = true;
      await getSupabase()!.auth.signOut().catch(() => {});
    } else {
      const all = await readLocal();
      delete all[user.email];
      await writeLocal(all);
      await AsyncStorage.removeItem(LOCAL_SESSION);
    }
    leave();
    resetProfile();
    return { ok: true };
  }, [mode, user, resetProfile, leave]);

  const api = useMemo(
    () => ({ mode, loaded, user, signUp, logIn, resetPassword, logOut, deleteAccount, gift, dismissGift: () => setGift(undefined), claimGifts }),
    [mode, loaded, user, signUp, logIn, resetPassword, logOut, deleteAccount, gift, claimGifts],
  );
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useAccount(): AccountApi {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAccount outside AccountProvider');
  return ctx;
}
