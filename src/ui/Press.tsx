import React from 'react';
import { Pressable as RNPressable, type GestureResponderEvent, type PressableProps } from 'react-native';
import { playUi } from './sound';

/**
 * A Pressable that makes a soft click, for everything you can press outside of a round (menus,
 * lobby, shop, friends…). During a round playUi() stays silent: the game has its own sounds.
 * Only real controls click (they all carry an accessibility role): tapping the dim area
 * around a pop-up doesn't.
 */
export function Pressable({ onPress, ...rest }: PressableProps) {
  const role = rest.accessibilityRole;
  const press =
    onPress && role
      ? (e: GestureResponderEvent) => {
          if (!rest.accessibilityState?.disabled) playUi(role === 'switch' ? (rest.accessibilityState?.checked ? 'off' : 'on') : 'click');
          onPress(e);
        }
      : onPress;
  return <RNPressable onPress={press} {...rest} />;
}
