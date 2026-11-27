// The challenge the wheel picked, as a white card with the category icon (like the app's challenge card).
import { Img } from 'remotion';
import { art, CATEGORY_INFO, type CategoryId } from '../brand/assets';
import { colors, fonts } from '../brand/theme';

export const ChallengeCard: React.FC<{
  category?: CategoryId;
  title?: string;
  detail?: string;
  /** 0 → 1 pop-in (use pop() from brand/motion). */
  scale?: number;
  /** Darker shade of the category colour for the lip and the label. */
  lip?: string;
}> = ({
  category = 'physical',
  title = 'Cookie face!',
  detail = 'Cookie on your forehead, into your mouth. No hands!',
  scale = 1,
  lip = '#1f9a63',
}) => {
  const info = CATEGORY_INFO[category];
  return (
    <div style={{
      transform: `scale(${scale})`, background: colors.white, borderRadius: 34, border: `8px solid ${info.color}`,
      padding: '18px 34px', display: 'flex', alignItems: 'center', gap: 22,
      boxShadow: `0 12px 0 ${lip}, 0 24px 40px rgba(0,0,0,0.4)`,
    }}>
      <Img src={art.category(category)} style={{ width: 120, height: 120, flexShrink: 0 }} />
      <div style={{ maxWidth: 560 }}>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 30, color: lip, letterSpacing: '0.12em' }}>{info.label.toUpperCase()}</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 68, color: colors.ink, lineHeight: 1 }}>{title}</div>
        <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 34, color: '#4B3D73', marginTop: 8, lineHeight: 1.2 }}>{detail}</div>
      </div>
    </div>
  );
};
