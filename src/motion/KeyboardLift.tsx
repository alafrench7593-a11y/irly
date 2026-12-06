import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { Keyboard, Platform, type KeyboardEvent, type StyleProp, type View, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

/**
 * Keeps its content above the keyboard, wherever the view sits on screen.
 * The stock keyboard avoider works from the view's position in its parent and
 * needs to be told how far that parent is from the top of the screen; under a
 * header and tabs (the community Chat tab) a wrong figure left the composer
 * behind the keyboard. Here the view is measured on screen each time the
 * keyboard moves: the padding is exactly what the keyboard covers, never a guess.
 *
 * The padding is one animated value on this view only. It is not a
 * LayoutAnimation: that one animates every layout change of the next frame,
 * anywhere in the app (a list receiving a message, a screen opening), and
 * could leave views half-way.
 */
export function KeyboardLift({ style, children }: { style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const ref = useRef<View>(null);
  // Top edge of the keyboard on screen, null while it is down.
  const keyboardTop = useRef<number | null>(null);
  const keyboardHeight = useRef(0);
  const lift = useSharedValue(0);
  // Where the padding is going (the value itself is mid-way while it animates).
  const target = useRef(0);

  const place = useCallback(
    (animate?: KeyboardEvent) => {
      const apply = (next: number) => {
        if (Math.abs(target.current - next) < 1) return;
        target.current = next;
        // With the keyboard's own duration on iOS; at once elsewhere and on a re-measure.
        const duration = animate && Platform.OS === 'ios' ? Math.min(Math.max(animate.duration, 0), 400) : 0;
        lift.set(duration > 0 ? withTiming(next, { duration, easing: Easing.bezier(0.17, 0.59, 0.4, 0.77) }) : next);
      };
      if (keyboardTop.current === null) return apply(0);
      // No view to measure: lifted by the keyboard's own height, never left behind it.
      if (typeof ref.current?.measureInWindow !== 'function') return apply(keyboardHeight.current);
      ref.current.measureInWindow((_x, y, _w, h) => {
        // The keyboard went down while the measure was on its way.
        if (keyboardTop.current === null) return apply(0);
        // A view that cannot be measured (not laid out yet): lifted by the keyboard's own height meanwhile,
        // never left behind it; its layout measures again.
        if (!Number.isFinite(y) || !Number.isFinite(h) || h <= 0) return apply(keyboardHeight.current);
        apply(Math.max(0, y + h - keyboardTop.current));
      });
    },
    [lift],
  );

  useEffect(() => {
    if (Platform.OS === 'web') return;
    const ios = Platform.OS === 'ios';
    const up = (e: KeyboardEvent) => {
      keyboardTop.current = e.endCoordinates.height > 0 ? e.endCoordinates.screenY : null;
      keyboardHeight.current = e.endCoordinates.height;
      place(e);
    };
    const down = (e: KeyboardEvent) => {
      keyboardTop.current = null;
      place(e);
    };
    // iOS reports every frame change (predictive bar, emoji, another language); Android shows and hides.
    const subs = ios ? [Keyboard.addListener('keyboardWillChangeFrame', up), Keyboard.addListener('keyboardWillHide', down)] : [Keyboard.addListener('keyboardDidShow', up), Keyboard.addListener('keyboardDidHide', down)];
    // The keyboard was already up when this screen opened (pushed from another field): no event will say so.
    const now = Keyboard.isVisible() ? Keyboard.metrics() : undefined;
    if (now && now.height > 0) {
      keyboardTop.current = now.screenY;
      keyboardHeight.current = now.height;
      place();
    }
    return () => subs.forEach((s) => s.remove());
  }, [place]);

  const pad = useAnimatedStyle(() => ({ paddingBottom: lift.get() }));

  return (
    <Animated.View ref={ref} style={[style, pad]} onLayout={() => (keyboardTop.current === null ? undefined : place())}>
      {children}
    </Animated.View>
  );
}
