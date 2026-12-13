import { useIsFocused } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { Keyboard, Platform, TextInput } from 'react-native';

/** What the hook needs from a scroll view: measured on screen, scrolled to an offset. */
type Scroller = {
  scrollTo: (to: { x?: number; y?: number; animated?: boolean }) => void;
  measureInWindow?: (cb: (x: number, y: number, w: number, h: number) => void) => void;
} | null;

const MARGIN = 16;

/**
 * Keeps the field being typed in above the keyboard, on a page that scrolls.
 * The page already shrinks above the keyboard (KeyboardAvoidingView), but the
 * scroll view never followed: a field low on the page, or a long text growing
 * line after line, went on under the keyboard (or under a footer button).
 * Here, when the keyboard comes up, when a field is tapped, and each time the
 * page's content grows (a multi-line field adding a line), the focused field
 * is measured on screen; if its bottom (where the text is being written) is
 * hidden, the page scrolls by exactly what is hidden, plus a small margin.
 *
 * Only the page on screen acts (a page left behind in the stack does not move).
 * `scroller` is the scroll view's ref; `offset` gives its current offset.
 */
export function useCaretInView(scroller: { readonly current: unknown }, offset: () => number) {
  const focused = useIsFocused();
  const keyboardTop = useRef<number | null>(null);
  const live = useRef(focused);
  useEffect(() => {
    live.current = focused;
  }, [focused]);

  const reveal = useCallback(() => {
    if (Platform.OS === 'web' || !live.current || keyboardTop.current === null) return;
    const field = TextInput.State.currentlyFocusedInput() as unknown as Scroller;
    const view = scroller.current as Scroller;
    if (!field || !view || typeof field.measureInWindow !== 'function' || typeof view.measureInWindow !== 'function') return;
    view.measureInWindow((_vx, vy, _vw, vh) => {
      field.measureInWindow?.((_x, y, _w, h) => {
        const kb = keyboardTop.current;
        if (kb === null || ![vy, vh, y, h].every(Number.isFinite) || h <= 0 || vh <= 0) return;
        // Above the scroll view (a header field): nothing to do here.
        if (y + h < vy) return;
        const visibleBottom = Math.min(kb, vy + vh);
        const hidden = y + h + MARGIN - visibleBottom;
        if (hidden <= 0) return;
        // A field taller than the space left: its bottom (the line being written) is what stays in view.
        view.scrollTo({ y: Math.max(0, offset() + hidden), animated: true });
      });
    });
  }, [scroller, offset]);

  // A field is tapped (or the content grows) once the keyboard is up: measured after the layout settles.
  const soon = useCallback(() => {
    setTimeout(reveal, 120);
  }, [reveal]);
  // A tap, not a scroll: the member scrolling away to reread the page is not pulled back to the field.
  const touchedAt = useRef(0);
  const onTouchStart = useCallback(() => {
    touchedAt.current = offset();
  }, [offset]);
  const onTouchEnd = useCallback(() => {
    if (Math.abs(offset() - touchedAt.current) < 4) soon();
  }, [offset, soon]);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    const up = Keyboard.addListener('keyboardDidShow', (e) => {
      keyboardTop.current = e.endCoordinates.height > 0 ? e.endCoordinates.screenY : null;
      reveal();
    });
    const down = Keyboard.addListener('keyboardDidHide', () => {
      keyboardTop.current = null;
    });
    return () => {
      up.remove();
      down.remove();
    };
  }, [reveal]);

  return { onContentSizeChange: soon, onTouchStart, onTouchEnd };
}
