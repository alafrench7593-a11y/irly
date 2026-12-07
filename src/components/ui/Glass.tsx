import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { memo, type ReactNode } from 'react';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { girlElevation, girlGlass, girlNacre, glassLevels, networkGirlGlass, networkGirlNacre, type GirlGlassVariant, type GlassLevel } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

type Props = {
  style?: StyleProp<ViewStyle>;
  /** Blur strength. Defaults to the level's. */
  intensity?: number;
  /** Glass laid on a photo: a whisper of white over a dark blur, whatever the theme. */
  dark?: boolean;
  /** Always the light glass, even when the app is in its night theme (a universe that stays light, like IRLY Girl). */
  light?: boolean;
  border?: boolean;
  /** thin: controls on photos · regular: panels · thick: bars, sheets, menus. */
  level?: GlassLevel;
  /** Soft light along the top edge, like a real pane. */
  highlight?: boolean;
  /** A soft drop shadow under the pane (cards, bars, sheets). */
  lifted?: boolean;
  /**
   * IRLY Girl only: the role of the pane (card, chip, field, bar, sheet, or
   * the dark `plum` glass). Defaults to the level's (thin: chip, regular:
   * card, thick: sheet). Ignored in Mixte.
   */
  variant?: GirlGlassVariant;
  /**
   * No live blur behind the pane: its solid tint, edge and sheen only (what Android draws).
   * For panes repeated many times on one screen (each bubble of a chat): a live blur per
   * pane is what the phone cannot hold, and the screen ends up black.
   */
  still?: boolean;
  children?: ReactNode;
};

// Web: an icon (an <svg>, not positioned) drawn after a glass layer would be
// painted under it, blurred (blank on the night theme's smoked glass). The
// glass marks itself (IRLY Girl's and Mixte's), and the icons that follow it
// are lifted into the same layer as the text. Nothing else moves: the icon
// keeps its place, only its paint order changes.
if (Platform.OS === 'web' && typeof document !== 'undefined' && !document.getElementById('irly-girl-glass')) {
  const css = document.createElement('style');
  css.id = 'irly-girl-glass';
  css.textContent = '[data-girl-glass] ~ svg, [data-irly-glass] ~ svg { position: relative; }';
  document.head.appendChild(css);
}

/**
 * Frosted glass, the base surface of the IRLY design system:
 * 1. a live blur of what is behind (iOS, web: backdrop-filter),
 * 2. a controlled tint (smoked on IRLY Noir, milky on IRLY Clair, rose
 *    veil in IRLY Girl, a whisper of white on a photo),
 * 3. a light edge: brighter along the top, fading down the sides,
 * 4. a sheen across the top half, like light on a real pane,
 * 5. optionally a soft shadow that lifts it off the ground.
 * On Android a denser tint stands in for the blur (no live blur cost) and
 * keeps text legible. The blur never animates: a pane fades in as a whole.
 */
export const Glass = memo(function Glass({ style, intensity, dark, light, border = true, level = 'regular', highlight = true, lifted, variant, still, children }: Props) {
  const t = useTheme();
  const girl = t.flavor === 'girl' && !dark;
  if (girl) {
    return (
      <GirlGlass style={style} intensity={intensity} border={border} highlight={highlight} lifted={lifted} still={still} variant={variant ?? glassLevels[level].girl}>
        {children}
      </GirlGlass>
    );
  }
  const night = t.mode === 'night' && !light && !girl;
  const isDark = dark || night;
  const spec = glassLevels[level];
  const tint = dark ? 'rgba(255,255,255,0.12)' : girl ? spec.girl : night ? spec.night : spec.day;
  const edgeTop = isDark ? 'rgba(255,255,255,0.28)' : girl ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)';
  const edgeLow = isDark ? 'rgba(255,255,255,0.07)' : girl ? 'rgba(201,47,114,0.14)' : 'rgba(10,10,10,0.06)';
  const shine = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.65)';
  const solid = isDark ? (dark ? 'rgba(40,42,46,0.86)' : 'rgba(24,26,31,0.95)') : girl ? 'rgba(255,246,250,0.96)' : 'rgba(255,255,255,0.95)';
  return (
    <View {...MIXTE_MARK} pointerEvents={decorative(children)} style={[styles.root, lifted ? { boxShadow: t.shadow.card } : null, style]}>
      {Platform.OS === 'android' || still ? (
        <View style={[StyleSheet.absoluteFill, styles.under, { backgroundColor: solid }]} />
      ) : (
        <>
          <BlurView intensity={intensity ?? spec.blur} tint={isDark ? 'dark' : 'light'} style={[StyleSheet.absoluteFill, styles.under]} />
          <View style={[StyleSheet.absoluteFill, styles.under, { backgroundColor: tint }]} />
        </>
      )}
      {highlight ? (
        <LinearGradient colors={[shine, 'rgba(255,255,255,0)']} locations={[0, 0.55]} style={[StyleSheet.absoluteFill, styles.under]} pointerEvents="none" />
      ) : null}
      {border ? (
        // The edge catches the light from above: bright on top, faint below.
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.edge, { borderColor: edgeLow, borderTopColor: edgeTop, borderLeftColor: edgeTop, borderRadius: flatRadius(style) }]} />
      ) : null}
      {children}
    </View>
  );
});

const WEB_MARK = Platform.OS === 'web' ? ({ dataSet: { girlGlass: '1' } } as object) : null;
const MIXTE_MARK = Platform.OS === 'web' ? ({ dataSet: { irlyGlass: '1' } } as object) : null;

/**
 * IRLY Girl's glass: live blur, a pearl (or plum) tint, a thin nacre rim all
 * round, a line of light along the top edge that fades out at the corners,
 * a sheen over the top half and a faint mother-of-pearl iridescence. The
 * rim is even (no lit side), so a pane reads as one piece of glass.
 */
function GirlGlass({ style, intensity, border, highlight, lifted, still, variant, children }: { style?: StyleProp<ViewStyle>; intensity?: number; border: boolean; highlight: boolean; lifted?: boolean; still?: boolean; variant: GirlGlassVariant; children?: ReactNode }) {
  // IRLY Network is the one violet place of IRLY Girl.
  const network = useTheme().network;
  const spec = (network ? networkGirlGlass : girlGlass)[variant];
  const r = flatRadius(style);
  const shadow = variant === 'plum' ? girlElevation.plum : variant === 'sheet' ? girlElevation.float : girlElevation.card;
  return (
    <View {...WEB_MARK} pointerEvents={decorative(children)} style={[styles.root, lifted ? { boxShadow: shadow } : null, style]}>
      {Platform.OS === 'android' || still ? (
        <View style={[StyleSheet.absoluteFill, styles.under, { backgroundColor: spec.fallback }]} />
      ) : (
        <>
          <BlurView intensity={intensity ?? spec.blur} tint={spec.dark ? 'dark' : 'light'} style={[StyleSheet.absoluteFill, styles.under]} />
          <View style={[StyleSheet.absoluteFill, styles.under, { backgroundColor: spec.tint }]} />
        </>
      )}
      {highlight ? (
        <>
          {spec.dark ? (
            // Plum glass glows from below with a bordeaux-rose light, so it reads deep, never grey.
            <LinearGradient colors={network ? ['rgba(106,59,238,0)', 'rgba(106,59,238,0.24)'] : ['rgba(185,43,105,0)', 'rgba(185,43,105,0.24)']} locations={[0.35, 1]} style={[StyleSheet.absoluteFill, styles.under]} pointerEvents="none" />
          ) : (
            <LinearGradient colors={network ? networkGirlNacre : girlNacre} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[StyleSheet.absoluteFill, styles.under]} pointerEvents="none" />
          )}
          <LinearGradient colors={[spec.sheen, 'rgba(255,255,255,0)']} locations={[0, 0.5]} style={[StyleSheet.absoluteFill, styles.under]} pointerEvents="none" />
        </>
      ) : null}
      {border ? <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.rim, { borderColor: spec.rim, borderRadius: r }]} /> : null}
      {border && highlight ? (
        // The top light: brightest in the middle of the edge, gone at the corners.
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(255,255,255,0)', spec.light, 'rgba(255,255,255,0)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.topLight, { left: Math.max(12, (r ?? 0) * 0.8), right: Math.max(12, (r ?? 0) * 0.8) }]}
        />
      ) : null}
      {children}
    </View>
  );
}

/**
 * A pane with nothing in it is the background of something else (a button,
 * a card, a sheet, laid as an absolute fill): it never takes the touch, so
 * the control it dresses, or the one under it, gets the tap.
 */
function decorative(children: ReactNode): 'none' | undefined {
  return children == null || children === false ? 'none' : undefined;
}

/** The pane's own corner radius, so its edge follows the same curve. */
function flatRadius(style: StyleProp<ViewStyle>): number | undefined {
  const flat = StyleSheet.flatten(style);
  return typeof flat?.borderRadius === 'number' ? flat.borderRadius : undefined;
}

const styles = StyleSheet.create({
  // The glass is its own stacking context and its layers sit under the
  // content, so icons (SVG) are never painted below the tint on web.
  root: { overflow: 'hidden', zIndex: 0 },
  under: { zIndex: -1 },
  edge: { borderWidth: StyleSheet.hairlineWidth * 2, zIndex: 1 },
  rim: { borderWidth: 1, zIndex: 1 },
  topLight: { position: 'absolute', top: 0, height: 1, zIndex: 1 },
});
