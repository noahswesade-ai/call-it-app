import React from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, type StyleProp, type ViewStyle } from 'react-native';

/**
 * The dim background of a pop-up that has a text box. It moves the pop-up above the keyboard,
 * and a tap outside always gets you out: the first one closes the keyboard, the next one the
 * pop-up. (Text boxes with several lines, and number pads, have no "done" key of their own.)
 */
export function KeyboardSafe({ style, cardStyle, onClose, children }: { style?: StyleProp<ViewStyle>; cardStyle?: StyleProp<ViewStyle>; onClose: () => void; children: React.ReactNode }) {
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Pressable style={style} accessible={false} onPress={() => (Keyboard.isVisible() ? Keyboard.dismiss() : onClose())}>
        <Pressable style={cardStyle} accessible={false} onPress={() => Keyboard.dismiss()}>
          {children}
        </Pressable>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

/** For ordinary screens: a tap on an empty spot closes the keyboard. */
export const dismissOnTap = {
  onStartShouldSetResponder: () => Keyboard.isVisible(),
  onResponderRelease: () => Keyboard.dismiss(),
};
