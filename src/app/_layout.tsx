import { BricolageGrotesque_700Bold, BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque';
import { PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProfileProvider } from '@/state/profile';
import { AccountProvider } from '@/state/account';
import { BlockSync } from '@/state/blocks';
import { PresenceProvider } from '@/net/presence';
import { RoomProvider } from '@/net/RoomProvider';
import { FollowGame } from '@/room/FollowGame';
import { colors } from '@/ui/theme';
import { Logo } from '@/ui/Logo';
import { BugReportButton } from '@/ui/BugReport';
import { GiftNotice } from '@/ui/GiftNotice';
import { MenuMusic } from '@/ui/music';
import { Notifications } from '@/ui/Notifications';
import { I18nProvider, t } from '@/i18n';
import { WEB_GUEST } from '@/state/webGuest';
import { PremiumNudges, UpgradeButton } from '@/monetize/PremiumNudges';

/**
 * On the web (the preview link), show the app inside a phone-sized frame whenever the
 * browser is wider than a phone, so it looks exactly like it will on a real device
 * instead of stretching to fill a desktop window. Phones are unaffected.
 */
const PHONE = { width: 390, height: 844 };

function PhoneFrame({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  if (Platform.OS !== 'web' || width <= PHONE.width + 40) return <>{children}</>;
  // Real phone width; height shrinks only if the browser window is shorter than a phone.
  // (No CSS scaling: it breaks the web build's screen-transition animations.)
  const frameHeight = Math.min(PHONE.height, height - 40);
  return (
    <View style={{ flex: 1, backgroundColor: '#0D0420', alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: PHONE.width,
          height: frameHeight,
          borderRadius: 48,
          overflow: 'hidden',
          borderWidth: 10,
          borderColor: '#000',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        }}
      >
        {children}
      </View>
      {WEB_GUEST ? null : <Text style={{ position: 'absolute', bottom: 8, color: '#6E5A99', fontSize: 12 }}>Phone preview · 390 wide</Text>}
    </View>
  );
}

/** Last resort if any screen crashes: never a blank page, and one tap starts again. */
export function ErrorBoundary({ retry }: { error: Error; retry: () => Promise<void> }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bgBottom, alignItems: 'center', justifyContent: 'center', gap: 20, padding: 24 }}>
      <Logo width={160} />
      <Text style={{ color: colors.white, fontSize: 20, fontWeight: '700', textAlign: 'center' }}>{t('room.oops')}</Text>
      <Pressable accessibilityRole="button" onPress={() => void retry()} style={{ backgroundColor: colors.gold, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 28 }}>
        <Text style={{ color: colors.ink, fontSize: 18, fontWeight: '800' }}>{t('root.again')}</Text>
      </Pressable>
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ BricolageGrotesque_700Bold, BricolageGrotesque_800ExtraBold, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold });
  // While fonts load, show the logo instead of a blank screen.
  if (!fontsLoaded)
    return (
      <View style={{ flex: 1, backgroundColor: colors.bgBottom, alignItems: 'center', justifyContent: 'center' }}>
        <Logo width={200} />
      </View>
    );
  return (
    <PhoneFrame>
    <SafeAreaProvider>
      <I18nProvider>
      <ProfileProvider>
        <AccountProvider>
        <RoomProvider>
        <PresenceProvider>
          <StatusBar style="light" />
          <FollowGame />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.bgBottom },
              animation: 'fade_from_bottom',
            }}
          />
          {/* Free accounts: "Upgrade to Premium" on the menus, plus the launch / pop-up prompts. */}
          <UpgradeButton />
          <PremiumNudges />
          <GiftNotice />
          {/* Game invites and friend requests, on top of every screen. */}
          <Notifications />
          <BlockSync />
          <MenuMusic />
          {/* Report-a-bug triangle, bottom-right on every screen. */}
          <BugReportButton />
        </PresenceProvider>
        </RoomProvider>
        </AccountProvider>
      </ProfileProvider>
      </I18nProvider>
    </SafeAreaProvider>
    </PhoneFrame>
  );
}
