import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Keyboard, LayoutAnimation, Platform, View, type KeyboardEvent, type StyleProp, type ViewStyle } from 'react-native';

/**
 * Keeps its content above the keyboard, wherever the view sits on screen.
 * The stock keyboard avoider works from the view's position in its parent and
 * needs to be told how far that parent is from the top of the screen; under a
 * header and tabs (the community Chat tab) a wrong figure left the composer
 * behind the keyboard. Here the view is measured on screen each time the
 * keyboard moves: the padding is exactly what the keyboard covers, never a guess.
 */
export function KeyboardLift({ style, children }: { style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const ref = useRef<View>(null);
  // Top edge of the keyboard on screen, null while it is down.
  const keyboardTop = useRef<number | null>(null);
  const [lift, setLift] = useState(0);

  const place = useCallback((animate?: KeyboardEvent) => {
    const top = keyboardTop.current;
    const apply = (next: number) => {
      setLift((now) => {
        if (Math.abs(now - next) < 1) return now;
        if (animate && animate.duration > 0 && Platform.OS === 'ios') {
          LayoutAnimation.configureNext({ duration: Math.max(animate.duration, 10), update: { duration: Math.max(animate.duration, 10), type: LayoutAnimation.Types[animate.easing] ?? 'keyboard' } });
        }
        return next;
      });
    };
    if (top === null || !ref.current) return apply(0);
    ref.current.measureInWindow((_x, y, _w, h) => {
      // The keyboard went down while the measure was on its way.
      if (keyboardTop.current === null) return apply(0);
      apply(Math.max(0, y + h - keyboardTop.current));
    });
  }, []);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    const ios = Platform.OS === 'ios';
    const up = (e: KeyboardEvent) => {
      keyboardTop.current = e.endCoordinates.height > 0 ? e.endCoordinates.screenY : null;
      place(e);
    };
    const down = (e: KeyboardEvent) => {
      keyboardTop.current = null;
      place(e);
    };
    // iOS reports every frame change (predictive bar, emoji, another language); Android shows and hides.
    const subs = ios ? [Keyboard.addListener('keyboardWillChangeFrame', up), Keyboard.addListener('keyboardWillHide', down)] : [Keyboard.addListener('keyboardDidShow', up), Keyboard.addListener('keyboardDidHide', down)];
    return () => subs.forEach((s) => s.remove());
  }, [place]);

  return (
    <View ref={ref} style={[style, { paddingBottom: lift }]} onLayout={() => (keyboardTop.current === null ? undefined : place())}>
      {children}
    </View>
  );
}
