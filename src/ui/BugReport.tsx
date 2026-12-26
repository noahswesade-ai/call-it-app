import { usePathname } from 'expo-router';
import { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, View } from 'react-native';
import { Pressable } from './Press';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useT } from '@/i18n';
import { deviceInfo, flushBugReports, sendBugReport } from '@/net/bugReports';
import { useRoom } from '@/net/RoomProvider';
import { useProfile } from '@/state/profile';
import { Icon } from './Icon';
import { KeyboardSafe } from './keyboard';
import { Button, tap } from './kit';
import { colors, fonts } from './theme';

type Kind = 'bug' | 'feedback';
let openFromElsewhere: ((kind?: Kind) => void) | undefined;

/** Opens "Report a bug or give feedback" (used by the in-game menu). */
export function openFeedback(kind: Kind = 'bug') {
  openFromElsewhere?.(kind);
}

/**
 * "Bug or feedback": a small speech-bubble button in the bottom-right corner of every screen
 * except the game itself (there it lives in the ☰ menu). Players pick "Something's broken"
 * or "Idea / feedback", type, and send. Bug reports include where it happened (screen,
 * room, phase, round), the player's name, the time and the device.
 */
export function BugReportButton() {
  const t = useT();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<Kind>('bug');
  const [text, setText] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'saved'>('idle');
  const path = usePathname();
  const { state, myId, isHost } = useRoom();
  const { profile } = useProfile();
  useEffect(() => {
    void flushBugReports();
  }, []);
  useEffect(() => {
    openFromElsewhere = (k) => {
      setKind(k ?? 'bug');
      setOpen(true);
    };
    return () => {
      openFromElsewhere = undefined;
    };
  }, []);

  const context = [
    `screen ${path}`,
    state ? `room ${state.code}` : null,
    state ? `phase ${state.phase}` : null,
    state?.round ? `round ${state.round.number}` : null,
    state?.round ? `question ${state.round.question.id}` : null,
    state ? (isHost ? 'host' : state.round?.judgeId === myId ? 'judging' : 'guest') : null,
    state ? `${state.players.length} players` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const send = async () => {
    if (!text.trim()) return;
    setStatus('sending');
    const body = (kind === 'feedback' ? '[Feedback] ' : '[Bug] ') + text.trim();
    const ok = await sendBugReport({ kind, text: body, context, name: profile.name, at: new Date().toISOString(), device: deviceInfo() });
    setStatus(ok ? 'sent' : 'saved');
    setText('');
    setTimeout(() => {
      setOpen(false);
      setStatus('idle');
    }, 1400);
  };

  return (
    <>
      {path !== '/room' && (
        <Pressable
          onPress={() => {
            tap();
            setKind('bug');
            setOpen(true);
          }}
          accessibilityRole="button"
          accessibilityLabel={t('bug.a11y')}
          hitSlop={8}
          style={[styles.fab, { bottom: insets.bottom + 6 }]}
        >
          <Icon name="feedback" size={14} color={colors.gold} strokeWidth={2.4} />
        </Pressable>
      )}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <KeyboardSafe style={styles.bg} cardStyle={styles.card} onClose={() => setOpen(false)}>
            <View style={styles.head}>
              <Icon name="feedback" size={20} color={colors.gold} />
              <Text style={styles.title}>{t('bug.title')}</Text>
              <Pressable onPress={() => setOpen(false)} hitSlop={12} accessibilityRole="button" accessibilityLabel={t('common.close')}>
                <Icon name="close" size={24} color={colors.white} />
              </Pressable>
            </View>
            {status === 'sent' || status === 'saved' ? (
              <Text style={styles.thanks}>{status === 'sent' ? t('bug.sent') : t('bug.saved')}</Text>
            ) : (
              <>
                <View style={styles.kinds}>
                  {(['bug', 'feedback'] as const).map((k) => (
                    <Pressable
                      key={k}
                      onPress={() => {
                        tap();
                        setKind(k);
                      }}
                      style={[styles.kind, kind === k && styles.kindOn]}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: kind === k }}
                    >
                      <Icon name={k === 'bug' ? 'warning' : 'idea'} size={16} color={kind === k ? colors.ink : colors.white} />
                      <Text style={[styles.kindText, kind === k && { color: colors.ink }]}>{k === 'bug' ? t('bug.kindBug') : t('bug.kindFeedback')}</Text>
                    </Pressable>
                  ))}
                </View>
                <Text style={styles.sub}>{kind === 'bug' ? t('bug.what') : t('bug.whatFeedback')}</Text>
                <TextInput
                  value={text}
                  onChangeText={setText}
                  placeholder={kind === 'bug' ? t('bug.placeholder') : t('bug.placeholderFeedback')}
                  placeholderTextColor="#8A84A6"
                  multiline
                  maxLength={1000}
                  style={styles.input}
                />
                {kind === 'bug' ? <Text style={styles.small}>{t('bug.alsoSend')}</Text> : null}
                <Button label={t('bug.send')} icon="share" disabled={!text.trim()} loading={status === 'sending'} onPress={send} />
                <Pressable onPress={() => setOpen(false)} accessibilityRole="button" style={{ alignSelf: 'center', padding: 6 }}>
                  <Text style={styles.cancel}>{t('common.cancel')}</Text>
                </Pressable>
              </>
            )}
        </KeyboardSafe>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 6,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(23,5,48,0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255,194,61,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },
  bg: { flex: 1, backgroundColor: 'rgba(5,2,14,0.7)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: { width: '100%', maxWidth: 420, backgroundColor: colors.surface, borderRadius: 20, padding: 18, gap: 10 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 22, flex: 1 },
  kinds: { flexDirection: 'row', gap: 8 },
  kind: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  kindOn: { backgroundColor: colors.gold, borderColor: colors.gold },
  kindText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 14 },
  sub: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 14 },
  input: { backgroundColor: colors.white, borderRadius: 12, padding: 12, minHeight: 110, textAlignVertical: 'top', fontSize: 16, fontFamily: fonts.bodySemi, color: colors.ink },
  small: { color: colors.dim, fontFamily: fonts.body, fontSize: 12 },
  cancel: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 15 },
  thanks: { color: colors.green, fontFamily: fonts.bodyBold, fontSize: 16, paddingVertical: 12 },
});
