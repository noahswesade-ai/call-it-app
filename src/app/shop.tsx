import { router } from 'expo-router';
import { t } from '@/i18n';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { ACCESSORY_BY_ID, itemKey } from '@/avatar/catalog';
import { ACCESSORY_IMAGES } from '@/avatar/images';
import {
  AD_DAILY_CAP,
  AD_REWARD,
  SELLING,
  STARTER_PACK,
  STORE_IS_PLACEHOLDER,
  TOKEN_PACKS,
  purchaseTokenPack,
  showRewardedAd,
  PROMO_CODES,
} from '@/monetize/store';
import { useProfile } from '@/state/profile';
import { UpgradeSpace } from '@/monetize/PremiumNudges';
import { PromoCodeEntry } from '@/monetize/PromoCode';
import { WEB_GUEST } from '@/state/webGuest';
import { CoinCounter, SpinningCoin } from '@/ui/Coin';
import { Body, Button, Card, Dim, H1, H2, Row, Screen } from '@/ui/kit';
import { Pulse, PopIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { Icon, IconLabel } from '@/ui/Icon';

const today = () => new Date().toISOString().slice(0, 10);

export default function Shop() {
  const { profile, addTokens, update } = useProfile();
  const [adBusy, setAdBusy] = useState(false);
  const [noAd, setNoAd] = useState(false);
  const adsToday = profile.adDay === today() ? profile.adCount : 0;
  const adsLeft = Math.max(0, AD_DAILY_CAP - adsToday);

  // Starter pack: offered once a player has played a few games, until bought. No countdown
  // timer: time-pressure offers earn a PEGI risk label and feel pushy (Goals doc).
  const eligible = !profile.starterPackBought && profile.gamesPlayed >= STARTER_PACK.offerAfterGames;
  useEffect(() => {
    if (SELLING && eligible && !profile.starterOfferAt) update({ starterOfferAt: Date.now() });
  }, [eligible, profile.starterOfferAt, update]);
  const showStarter = eligible;
  const starterItem = ACCESSORY_BY_ID[STARTER_PACK.accessory];

  return (
    <Screen scroll>
      <Row style={{ justifyContent: 'space-between' }}>
        <H1>{t('shop.title')}</H1>
        <CoinCounter coins={profile.tokens} size="lg" />
      </Row>
      <UpgradeSpace />
      {WEB_GUEST ? (
        <Card style={{ alignItems: 'center', gap: 10 }}>
          <Body style={{ textAlign: 'center' }}>{t(SELLING ? 'web.shopInApp' : 'web.shopInAppFree')}</Body>
          <Button icon="phone" label={t('web.getApp')} onPress={() => router.push('/login')} />
        </Card>
      ) : null}
      {SELLING && !WEB_GUEST && STORE_IS_PLACEHOLDER && (
        <Card style={{ backgroundColor: 'rgba(80,50,10,0.6)' }}>
          <Dim>{t('shop.testMode')}</Dim>
        </Card>
      )}

      {SELLING && showStarter && (
        <PopIn>
          <Pulse scale={1.02} duration={900}>
            <View style={styles.starter}>
              <IconLabel icon="gift" textStyle={styles.starterTag}>{t('shop.starterTag')}</IconLabel>
              <Row style={{ gap: 12 }}>
                <SpinningCoin size={54} every={1500} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.starterBig}>{t('shop.coinsN', { n: STARTER_PACK.tokens.toLocaleString() })}</Text>
                  <Text style={styles.starterSub}>+ {starterItem?.name} ({t('tier.rare')})</Text>
                </View>
                <Image source={ACCESSORY_IMAGES[STARTER_PACK.accessory]} style={{ width: 56, height: 56 }} resizeMode="contain" />
              </Row>
              <Text style={styles.starterValue}>{t('shop.starterValue', { price: '$0.99' })}</Text>
              <Button
                label={t('shop.getIt', { price: STARTER_PACK.price })}
                onPress={async () => {
                  if (await purchaseTokenPack(STARTER_PACK.id)) {
                    addTokens(STARTER_PACK.tokens);
                    update({
                      starterPackBought: true,
                      owned: Array.from(new Set([...profile.owned, itemKey('accessory', STARTER_PACK.accessory)])),
                    });
                  }
                }}
              />
            </View>
          </Pulse>
        </PopIn>
      )}

      {!WEB_GUEST && (<>
      <Card>
        <H2>{t('shop.free')}</H2>
        <Body>
          {t('shop.watchFor', { n: AD_REWARD, left: adsLeft, cap: AD_DAILY_CAP })}
        </Body>
        <Button
          label={adsLeft > 0 ? t('shop.watch', { n: AD_REWARD }) : t('shop.tomorrow')}
          variant="secondary"
          loading={adBusy}
          disabled={adsLeft === 0}
          onPress={async () => {
            if (adBusy) return;
            setAdBusy(true);
            const ad = await showRewardedAd();
            setAdBusy(false);
            setNoAd(ad === 'unavailable');
            if (ad === 'done') {
              addTokens(AD_REWARD);
              update({ adDay: today(), adCount: adsToday + 1 });
            }
          }}
        />
        {noAd && <Dim style={{ textAlign: 'center' }}>{t('ad.none')}</Dim>}
      </Card>

      {SELLING && <H2>{t('shop.packs')}</H2>}
      {SELLING && TOKEN_PACKS.map((pack, i) => (
        <PopIn key={pack.id} delay={i * 80}>
          <View style={[styles.pack, pack.tag === 'MOST POPULAR' && styles.popular, pack.tag === 'BEST VALUE' && styles.best]}>
            {pack.tag && <Text style={[styles.tag, pack.tag === 'BEST VALUE' && { backgroundColor: colors.green }]}>{pack.tag === 'BEST VALUE' ? t('shop.bestValue') : t('shop.popular')}</Text>}
            <Row style={{ flex: 1 }}>
              <SpinningCoin size={32 + i * 5} every={2400 + i * 400} />
              <View>
                <Text style={styles.packAmount}>{pack.tokens.toLocaleString()}</Text>
                {pack.bonus > 0 && <Text style={styles.bonus}>{t('shop.bonus', { n: pack.bonus })}</Text>}
              </View>
            </Row>
            <Button
              small
              label={pack.price}
              onPress={async () => {
                if (await purchaseTokenPack(pack.id)) addTokens(pack.tokens);
              }}
            />
          </View>
        </PopIn>
      ))}
      </>)}
      {PROMO_CODES && <PromoCodeEntry />}
      <Button icon="palette" label={t('lob.customizeA11y')} variant="secondary" onPress={() => router.push('/avatar')} />
      <Button label={t('join.back')} variant="ghost" onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  starter: {
    backgroundColor: colors.party,
    borderColor: colors.gold,
    borderWidth: 3,
    borderRadius: 24,
    padding: 16,
    gap: 10,
    shadowColor: colors.gold,
    shadowOpacity: 0.6,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 0 },
  },
  starterTag: { color: colors.gold, fontFamily: fonts.display, fontSize: 13, letterSpacing: 1 },
  starterBig: { color: colors.white, fontFamily: fonts.display, fontSize: 28 },
  starterSub: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 15 },
  starterValue: { color: colors.green, fontFamily: fonts.bodyBold, fontSize: 14 },
  pack: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    padding: 14,
    paddingTop: 18,
  },
  popular: { borderColor: colors.gold, backgroundColor: 'rgba(255,201,60,0.12)' },
  best: { borderColor: colors.green, backgroundColor: 'rgba(46,224,127,0.1)' },
  tag: {
    position: 'absolute',
    top: -10,
    left: 14,
    backgroundColor: colors.gold,
    color: colors.ink,
    fontFamily: fonts.display,
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 99,
    overflow: 'hidden',
  },
  packAmount: { color: colors.gold, fontSize: 26, fontFamily: fonts.display },
  bonus: { color: colors.green, fontFamily: fonts.bodyBold, fontSize: 13 },
});
