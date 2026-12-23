import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { memo, useEffect, useMemo, useState, type ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { photo as photoUrl } from "@/data/photos";
import { usePhotoOverridesVersion } from "@/features/photo/overrides";
import { useStore } from "@/state/store";
import { forgetLink, signedLinks, storedKey, type Bucket } from "@/features/server/media";
import type { Visual } from "@/data/types";
import type { LightId } from "@/theme/lights";
import { useTheme } from "@/theme/useTheme";

type Props = {
  visual: Visual;
  /** Destination light: tints the loading state behind the photo. */
  light: LightId;
  style?: StyleProp<ViewStyle>;
  /** Bottom gradient so text stays legible on any photo. */
  scrim?: "none" | "soft" | "strong" | "full";
  width?: number;
  /** Background use: heavy blur (desktop frame backdrop). */
  blur?: number;
  children?: ReactNode;
  recyclingKey?: string;
  /** Large headers only: the photo drifts slowly (a quiet Ken Burns), never with reduced motion. */
  drift?: boolean;
  /** The frame's colours while loading (or when the photo cannot load): a universe's own, e.g. IRLY Girl's pinks. */
  tint?: { base: string; pulse: string };
  /** Always the key's first picture (the Dubai photo of a Dubai key), never another photo of the subject. */
  pinned?: boolean;
  /** Above the fold (a page's header, the Home hero): fetched before the photos further down. Large headers (drift) always are. */
  priority?: "low" | "normal" | "high";
};

const SCRIMS = {
  soft: { colors: ["rgba(0,0,0,0)", "rgba(0,0,0,0.45)"] as const, start: 0.45 },
  strong: {
    colors: ["rgba(0,0,0,0)", "rgba(0,0,0,0.78)"] as const,
    start: 0.25,
  },
  full: { colors: ["rgba(0,0,0,0.3)", "rgba(0,0,0,0.84)"] as const, start: 0 },
};

/**
 * A real photograph. While it loads, the frame is a skeleton with the
 * exact geometry of the photo: grey with a soft breathing pulse. The photo
 * then arrives blur-to-sharp (a soft cross-dissolve) and is cached on disk
 * for next time.
 */
export const Photo = memo(function Photo({
  visual,
  light,
  style,
  scrim = "none",
  width = 900,
  blur,
  children,
  recyclingKey,
  drift,
  tint,
  pinned,
  priority,
}: Props) {
  // loading: breathing placeholder · done: photo shown, or the plain
  // destination colours if the network refused it (no endless pulse).
  const [status, setStatus] = useState<"loading" | "done">("loading");
  const t = useTheme();
  // IRLY Girl waits on a warm rose-cream, never a grey box, and keeps IRLY's photos of women.
  const girl = t.flavor === "girl";
  // With a recyclingKey (the thing's id), the same photo on every screen;
  // without one, chosen once per place on screen (never on every render).
  // The IRLY team may have replaced this key's photo (back office): a new list re-resolves it.
  const overrides = usePhotoOverridesVersion();
  // IRLY Bali shows photos of Bali: another destination re-resolves the key.
  const destination = useStore((s) => s.destinationId);
  const stockUrl = useMemo(
    () => photoUrl(visual.photo, width, recyclingKey, pinned, girl),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [visual.photo, width, recyclingKey, pinned, girl, overrides, destination],
  );
  // A stored photo's link that fails (expired: the screen kept it for hours)
  // is signed again once; if that fails too (file gone), the stock photo
  // shows instead of a grey box. Both are tied to this very link: another
  // cover (a new link) is never replaced by what was found for this one.
  const [renewed, setRenewed] = useState<{ from: string; uri: string } | null>(null);
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const own = visual.uri && renewed?.from === visual.uri ? renewed.uri : visual.uri;
  const uri = own && visual.uri !== failedUri ? own : stockUrl;
  const night = t.mode === "night";
  void light;
  const pulse = useSharedValue(0);
  const loading = status === "loading";

  useEffect(() => {
    if (!loading) {
      cancelAnimation(pulse);
      return;
    }
    pulse.set(
      withRepeat(
        withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.quad) }),
        -1,
        true,
      ),
    );
  }, [loading, pulse]);

  const reduced = useReducedMotion();
  const move = useSharedValue(0);
  const drifting = Boolean(drift) && !reduced && !loading;
  useEffect(() => {
    if (!drifting) return;
    move.set(
      withRepeat(
        withTiming(1, { duration: 16000, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
    return () => cancelAnimation(move);
  }, [drifting, move]);
  const driftStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: 1.02 + move.get() * 0.07 },
      { translateX: (move.get() - 0.5) * 14 },
      { translateY: (0.5 - move.get()) * 8 },
    ],
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: loading ? 0.18 + pulse.get() * 0.22 : 0,
  }));
  const sc = scrim !== "none" ? SCRIMS[scrim] : null;

  return (
    <View style={[styles.root, style]}>
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: tint?.base ?? (night ? "#15171B" : girl ? "#F3E1E6" : "#E4E4E1") },
        ]}
      />
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: tint?.pulse ?? (night ? "#20232A" : girl ? "#FBF2F4" : "#F4F4F2") },
          pulseStyle,
        ]}
        pointerEvents="none"
      />
      <Animated.View
        style={[StyleSheet.absoluteFill, drift && !reduced ? driftStyle : null]}
      >
        <Image
          // A stored cover is cached under its file path, not its signed link (which changes every few hours).
          source={{ uri, cacheKey: storedKey(uri) }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          // Short: a photo already on the phone shows at once, a new one fades in without making anyone wait.
          transition={{ duration: 240, effect: "cross-dissolve" }}
          cachePolicy="memory-disk"
          priority={priority ?? (drift ? "high" : "normal")}
          recyclingKey={recyclingKey}
          blurRadius={blur}
          onLoad={() => setStatus("done")}
          onError={() => {
            const from = visual.uri;
            if (!from || uri !== own) return setStatus("done");
            const stored = renewed?.from === from ? undefined : storedKey(from);
            const slash = stored ? stored.indexOf("/") : -1;
            if (!stored || slash < 0) return setFailedUri(from);
            forgetLink(from);
            signedLinks(stored.slice(0, slash) as Bucket, [stored.slice(slash + 1)])
              .then((m) => {
                const fresh = m[stored.slice(slash + 1)];
                if (fresh && fresh !== from) setRenewed({ from, uri: fresh });
                else setFailedUri(from);
              })
              .catch(() => setFailedUri(from));
          }}
          accessibilityIgnoresInvertColors
        />
      </Animated.View>
      {sc ? (
        <LinearGradient
          colors={sc.colors}
          start={{ x: 0, y: sc.start }}
          end={{ x: 0, y: 1 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
      ) : null}
      {children}
    </View>
  );
});

const styles = StyleSheet.create({
  root: { overflow: "hidden" },
});
