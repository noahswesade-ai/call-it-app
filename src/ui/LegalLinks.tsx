import { Linking, StyleSheet, Text, View } from 'react-native';
import { Pressable } from './Press';
import { useT } from '@/i18n';
import { colors, fonts } from './theme';

export const PRIVACY_URL = 'https://playunderdog.online/privacy/';
/** Apple's standard licence agreement, which applies to every app without its own terms. */
export const TERMS_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

/** Privacy policy and terms: Apple wants both easy to find inside the app. */
export function LegalLinks() {
  const t = useT();
  return (
    <View style={styles.row}>
      {([['legal.privacy', PRIVACY_URL], ['legal.terms', TERMS_URL]] as const).map(([key, url]) => (
        <Pressable key={key} onPress={() => void Linking.openURL(url)} accessibilityRole="link" hitSlop={8}>
          <Text style={styles.link}>{t(key)}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 20, paddingVertical: 6 },
  link: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 13, textDecorationLine: 'underline' },
});
