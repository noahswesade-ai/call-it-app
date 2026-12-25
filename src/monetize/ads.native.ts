import { getTrackingPermissionsAsync, requestTrackingPermissionsAsync } from 'expo-tracking-transparency';
import { Platform } from 'react-native';
import type { AdResult } from './ads';

/**
 * Real AdMob ads for the phone app.
 *
 *  - Everyday builds and TestFlight show Google's TEST ads: tapping your own real ads can get
 *    an AdMob account closed. Only the App Store build sets EXPO_PUBLIC_ADS_LIVE=1.
 *  - Apple's "Allow tracking?" question is asked once, after the EU consent form. Ads are
 *    only personalised after a yes, and never for a player we know is under 18. Saying no
 *    changes nothing else (Apple forbids rewarding or requiring a yes).
 *  - An ad that won't load never blocks the game.
 *  - Expo Go has no ad code in it: adsLive() is false there and the stand-in ad is used.
 */
const UNITS = Platform.select({
  ios: { coins: 'ca-app-pub-4207317481083922/6688952720', endOfGame: 'ca-app-pub-4207317481083922/4216345395' },
  // Android needs its own app and ad units in AdMob.
  default: undefined,
});
const REAL = process.env.EXPO_PUBLIC_ADS_LIVE === '1';
const request = { requestNonPersonalizedAdsOnly: true };
let minor = false;

type Sdk = typeof import('react-native-google-mobile-ads');
let sdk: Sdk | null | undefined;
function getSdk(): Sdk | null {
  if (sdk === undefined) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      sdk = UNITS ? (require('react-native-google-mobile-ads') as Sdk) : null;
    } catch {
      sdk = null;
    }
  }
  return sdk;
}

export const adsLive = (): boolean => !!getSdk();

type Kind = 'coins' | 'endOfGame';
type Ad = ReturnType<Sdk['RewardedAd']['createForAdRequest']> | ReturnType<Sdk['InterstitialAd']['createForAdRequest']>;
type Slot = { ad: Ad; ready: Promise<boolean>; at: number };
const slots: Partial<Record<Kind, Slot>> = {};
/** Google drops ads that have waited longer than an hour. */
const STALE_MS = 50 * 60_000;

async function askTracking() {
  const now = await getTrackingPermissionsAsync().catch(() => undefined);
  return now?.status === 'undetermined' ? requestTrackingPermissionsAsync().catch(() => undefined) : now;
}

let started: Promise<boolean> | undefined;
function start(): Promise<boolean> {
  started ??= (async () => {
    const m = getSdk();
    if (!m) return false;
    // Shows Google's consent form only where one is required (set up in AdMob → Privacy & messaging).
    await m.AdsConsent.gatherConsent().catch(() => undefined);
    const info = await m.AdsConsent.getConsentInfo().catch(() => undefined);
    if (!info?.canRequestAds) {
      started = undefined; // ask again next time (e.g. the phone was offline)
      return false;
    }
    // The answer is remembered by the phone: asking again shows nothing.
    const tracking = minor ? undefined : await askTracking();
    request.requestNonPersonalizedAdsOnly = !tracking?.granted;
    await m.default().setRequestConfiguration({ maxAdContentRating: m.MaxAdContentRating.T });
    await m.default().initialize();
    return true;
  })().catch(() => {
    started = undefined;
    return false;
  });
  return started;
}

function load(kind: Kind): Slot {
  const old = slots[kind];
  if (old && Date.now() - old.at < STALE_MS) return old;
  const m = getSdk()!;
  const rewarded = kind === 'coins';
  const unit = REAL ? UNITS![kind] : rewarded ? m.TestIds.REWARDED : m.TestIds.INTERSTITIAL;
  const ad: Ad = rewarded ? m.RewardedAd.createForAdRequest(unit, request) : m.InterstitialAd.createForAdRequest(unit, request);
  const ready = new Promise<boolean>((resolve) => {
    if (rewarded) (ad as ReturnType<Sdk['RewardedAd']['createForAdRequest']>).addAdEventListener(m.RewardedAdEventType.LOADED, () => resolve(true));
    else (ad as ReturnType<Sdk['InterstitialAd']['createForAdRequest']>).addAdEventListener(m.AdEventType.LOADED, () => resolve(true));
    (ad as ReturnType<Sdk['InterstitialAd']['createForAdRequest']>).addAdEventListener(m.AdEventType.ERROR, () => {
      if (slots[kind]?.ad === ad) delete slots[kind];
      resolve(false);
    });
  });
  const slot = { ad, ready, at: Date.now() };
  slots[kind] = slot;
  ad.load();
  return slot;
}

export async function prepareAds(opts: { minor?: boolean } = {}): Promise<void> {
  minor = !!opts.minor;
  if (minor) request.requestNonPersonalizedAdsOnly = true;
  if (!(await start())) return;
  load('coins');
  load('endOfGame');
}

const within = <T,>(p: Promise<T>, ms: number, otherwise: T) => Promise.race([p, new Promise<T>((r) => setTimeout(() => r(otherwise), ms))]);

async function show(kind: Kind, waitMs: number): Promise<AdResult> {
  const m = getSdk();
  if (!m) return 'unavailable';
  const loaded = await within(
    start().then((ok) => (ok ? load(kind).ready : false)),
    waitMs,
    false,
  );
  const slot = slots[kind];
  if (!loaded || !slot) return 'unavailable';
  delete slots[kind]; // each ad can be shown once
  const result = await new Promise<AdResult>((resolve) => {
    let earned = kind !== 'coins';
    const ad = slot.ad as ReturnType<Sdk['RewardedAd']['createForAdRequest']>;
    if (kind === 'coins') ad.addAdEventListener(m.RewardedAdEventType.EARNED_REWARD, () => (earned = true));
    ad.addAdEventListener(m.AdEventType.CLOSED, () => resolve(earned ? 'done' : 'dismissed'));
    ad.addAdEventListener(m.AdEventType.ERROR, () => resolve('unavailable'));
    ad.show().catch(() => resolve('unavailable'));
  });
  load(kind); // have the next one ready
  return result;
}

export const rewardedAd = () => show('coins', 8000);
export const interstitialAd = () => show('endOfGame', 4000);

export async function adPrivacyNeeded(): Promise<boolean> {
  const m = getSdk();
  if (!m) return false;
  const info = await m.AdsConsent.getConsentInfo().catch(() => undefined);
  return info?.privacyOptionsRequirementStatus === m.AdsConsentPrivacyOptionsRequirementStatus.REQUIRED;
}

export async function openAdPrivacy(): Promise<void> {
  await getSdk()?.AdsConsent.showPrivacyOptionsForm().catch(() => undefined);
}
