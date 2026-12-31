import { Redirect, router } from 'expo-router';
import { useAccount } from '@/state/account';
import { useT } from '@/i18n';
import { launch } from '@/state/launch';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { useRoom } from '@/net/RoomProvider';
import { AgeGate } from '@/room/Lobby';
import { partyFree } from '@/state/access';
import { shouldShowIntro } from '@/state/intro';
import type { AvatarLoadout } from '@/game/types';
import { useProfile } from '@/state/profile';
import { CoinCounter } from '@/ui/Coin';
import { Button, Dim, Screen } from '@/ui/kit';
import { Bob, PopIn, SlideIn } from '@/ui/motion';
import { usePresence } from '@/net/presence';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useScreenSize } from '@/ui/screenSize';
import { FriendsOnline } from '@/ui/FriendsOnline';
import { colors, fonts } from '@/ui/theme';
import { Icon } from '@/ui/Icon';
import { Logo } from '@/ui/Logo';
import { prepareAds } from '@/monetize/ads';
import { WEB_GUEST } from '@/state/webGuest';
import { unlockWithAd } from '@/monetize/unlock';

/** Clean wordmark: one weight, one colour, the accent kept for "dog". Fades in once. */
/** The brand logo, large, as the hero of the home screen. */
function HomeLogo({ width }: { width: number }) {
  return (
    <PopIn>
      <Logo width={width} />
    </PopIn>
  );
}

const FRIENDS: AvatarLoadout[] = [{ animal: 'frog' }, { animal: 'bear' }, { animal: 'cat' }, { animal: 'panda' }];

/** Your animal with two friends, peeking over the first button. */
function Peekers({ mine }: { mine: AvatarLoadout }) {
  const [l, r] = FRIENDS.filter((f) => f.animal !== mine.animal);
  return (
    <View style={styles.peekers} pointerEvents="none">
      {[l, mine, r].map((a, i) => (
        <PopIn key={i} delay={450 + i * 110} from={0.2}>
          <Bob amount={12} duration={1500 + i * 170} delay={i * 260}>
            <AnimalAvatar avatar={a} size={i === 1 ? 108 : 90} mood="happy" />
          </Bob>
        </PopIn>
      ))}
    </View>
  );
}

export default function Home() {
  const { profile, loaded, update } = useProfile();
  const t = useT();
  const account = useAccount();
  const { hostRoom, onlineAvailable } = useRoom();
  const [ageGate, setAgeGate] = useState(false);
  const [partyBusy, setPartyBusy] = useState(false);

  // Load the first ads (and ask for consent where required), once past the opening screens.
  const wantsAds = loaded && account.loaded && !profile.premium && !WEB_GUEST && profile.seenIntro && (launch.authDone || !!account.user);
  const knownMinor = profile.birthYear !== undefined && new Date().getFullYear() - profile.birthYear < 18;
  useEffect(() => {
    if (wantsAds) void prepareAds({ minor: knownMinor });
  }, [wantsAds, knownMinor]);

  // Everything at its true size: the logo takes the height this phone has left over, and the
  // peeking animals stay away on the shortest phones. (Shrinking the whole page blurs it.)
  const insets = useSafeAreaInsets();
  const avail = useScreenSize().height - insets.top - insets.bottom;
  const roomy = avail >= 830;
  const isDev = !!profile.developer && !!account.user;
  // Website guests: a clear way to log in or sign up.
  const webGuest = WEB_GUEST && !account.user;
  const pill = !!usePresence().friends;
  // Two lines in English; a longer language can need three.
  const [tagline, setTagline] = useState(54);
  const spare = avail - (roomy ? 594 : 496) - (pill ? 62 : 0) - (isDev || webGuest ? 44 : 0) - (tagline - 54);
  const peek = spare >= 150;
  const logo = Math.round(Math.max(96, Math.min(236, peek ? spare : spare + 92)));

  if (!loaded || !account.loaded) return <Screen>{null}</Screen>;
  // Every app open: guests see sign up / log in first (state/launch.ts).
  if (account.user) launch.authDone = true;
  if (!launch.authDone) return <Redirect href="/login" />;
  if (shouldShowIntro(profile.seenIntro)) return <Redirect href="/welcome" />;

  // No Premium and the free Party game is used: a short video opens the next one.
  const needsAd = !partyFree(profile);
  const trialAvailable = !profile.premium && !needsAd;

  const hostParty = async () => {
    if (needsAd) {
      if (partyBusy) return;
      setPartyBusy(true);
      const open = await unlockWithAd();
      setPartyBusy(false);
      if (!open) return;
    }
    const code = hostRoom({ mode: 'party', partyUnlocked: needsAd });
    router.push({ pathname: '/room', params: { code } });
  };

  const onParty = () => {
    // Age first: nobody under 18 is shown a video for Party mode.
    if (!profile.ageConfirmed) return setAgeGate(true);
    void hostParty();
  };

  return (
    <Screen scroll stage="home" style={[{ flexGrow: 1, justifyContent: 'space-between' }, !roomy && { gap: 8, paddingVertical: 10 }]}>
      <View style={styles.topBar}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Pressable onPress={() => router.push('/account')} style={styles.me} accessibilityRole="button" accessibilityLabel={t('acc.profileA11y')}>
            <AnimalAvatar avatar={profile.avatar} size={34} mood="happy" premium={profile.premium} />
            <Text style={styles.meName} numberOfLines={1}>
              {profile.name}
            </Text>
          </Pressable>
          <Pressable onPress={() => router.push('/welcome')} style={styles.help} accessibilityRole="button" accessibilityLabel={t('wel.title')}>
            <Text style={styles.helpText}>?</Text>
          </Pressable>
          {/* Friends (accounts): add friends, invite them, send gifts. */}
          <Pressable onPress={() => router.push('/friends')} style={styles.help} accessibilityRole="button" accessibilityLabel={t('home.friends')}>
            <Icon name="users" size={18} color={colors.white} />
          </Pressable>
        </View>
        <CoinCounter coins={profile.tokens} onPress={() => router.push('/shop')} />
      </View>

      <View style={{ alignItems: 'center', gap: 6 }}>
        <HomeLogo width={logo} />
        <SlideIn from="bottom" delay={400}>
          <Text style={styles.tagline} onLayout={(e) => setTagline(Math.round(e.nativeEvent.layout.height))}>
            {t('home.tagline1')}{'\n'}
            <Text style={{ color: colors.gold }}>{t('home.tagline2')}</Text>
          </Text>
        </SlideIn>
      </View>

      {/* Which friends have the app open, with one-tap invites. */}
      <FriendsOnline />

      <View style={{ gap: roomy ? 15 : 10 }}>
        {peek ? <Peekers mine={profile.avatar} /> : null}
        <SlideIn from="left" delay={250}>
          <Button
            big={roomy}
            icon="party"
            label={t('home.host')}
            subtitle={t('home.hostSub')}
            disabled={!onlineAvailable}
            onPress={() => {
              const code = hostRoom({ mode: 'classic' });
              router.push({ pathname: '/room', params: { code } });
            }}
          />
        </SlideIn>
        <SlideIn from="right" delay={380}>
          <Button big={roomy} variant="cyan" icon="phone" label={t('home.join')} subtitle={t('home.joinSub')} disabled={!onlineAvailable} onPress={() => router.push('/join')} />
        </SlideIn>
        <SlideIn from="left" delay={510}>
          <Button
            big={roomy}
            variant="party"
            icon="beer"
            loading={partyBusy}
            label={t('home.party')}
            subtitle={needsAd ? t(WEB_GUEST ? 'web.needPremium' : 'lx.watchUnlock') : t('home.partySub')}
            sticker={trialAvailable ? t('home.partyTrial') : undefined}
            disabled={!onlineAvailable}
            onPress={onParty}
          />
        </SlideIn>
      </View>

      {webGuest && (
        <Pressable onPress={() => router.push('/login')} style={{ alignSelf: 'center', padding: 8 }} accessibilityRole="button">
          <Text style={styles.signIn}>{t('account.signIn')}</Text>
        </Pressable>
      )}

      {/* Practice with bots: Developer accounts only (the owner gives those). */}
      {isDev && (
        <Pressable
          onPress={() => {
            hostRoom({ practiceBots: 6 });
            router.push('/room');
          }}
          style={{ alignSelf: 'center', padding: 8 }}
          accessibilityRole="button"
        >
          <Dim style={{ textDecorationLine: 'underline' }}>{t('home.practice')}</Dim>
        </Pressable>
      )}

      <AgeGate
        visible={ageGate}
        onConfirm={() => {
          update({ ageConfirmed: true });
          setAgeGate(false);
          void hostParty();
        }}
        onCancel={() => setAgeGate(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  peekers: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-end', gap: 14, marginBottom: -26 },
  help: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  me: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 99,
    paddingLeft: 3,
    paddingRight: 12,
    paddingVertical: 2,
    maxWidth: 170,
  },
  meName: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 14, flexShrink: 1 },
  signIn: { color: colors.gold, fontFamily: fonts.bodyBold, fontSize: 16, textDecorationLine: 'underline' },
  helpText: { color: colors.white, fontFamily: fonts.display, fontSize: 18 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tagline: { color: colors.white, fontFamily: fonts.displaySemi, fontSize: 19, lineHeight: 25, textAlign: 'center', letterSpacing: -0.2, marginTop: 4 },
});
