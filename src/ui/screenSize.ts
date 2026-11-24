import { Platform, useWindowDimensions } from 'react-native';

/** Inner size of the phone frame used by the web preview (see app/_layout.tsx). */
export const PHONE_FRAME = { width: 370, height: 824 };

/**
 * Screen size for layout/effects. On the web preview inside the phone frame this is
 * the frame's size, not the desktop window's; on real phones it's the window.
 */
export function useScreenSize(): { width: number; height: number } {
  const d = useWindowDimensions();
  if (Platform.OS === 'web' && d.width > 430) return { width: PHONE_FRAME.width, height: Math.min(PHONE_FRAME.height, d.height - 60) };
  return d;
}

/**
 * Where the phone screen is inside the window. Pop-ups (Modal) draw over the whole browser
 * window on the web preview; wrap their content in a View with this style so menus and
 * sheets that hug an edge stay inside the phone frame. Full screen on real phones.
 */
export function usePhoneRect(): { position: 'absolute'; left: number; top: number; width: number; height: number; overflow: 'hidden' } {
  const d = useWindowDimensions();
  // Matches PhoneFrame in app/_layout.tsx: 390 × min(844, window − 40), 10px border, centred.
  if (Platform.OS === 'web' && d.width > 430) {
    const outerH = Math.min(844, d.height - 40);
    return { position: 'absolute', left: (d.width - 390) / 2 + 10, top: (d.height - outerH) / 2 + 10, width: 370, height: outerH - 20, overflow: 'hidden' };
  }
  return { position: 'absolute', left: 0, top: 0, width: d.width, height: d.height, overflow: 'hidden' };
}
