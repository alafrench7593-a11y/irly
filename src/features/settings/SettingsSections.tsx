import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, Linking, StyleSheet, Switch, View } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';
import { Button } from '@/components/ui/Button';
import { Divider, SectionHeader } from '@/components/ui/Controls';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Sheet } from '@/components/ui/Sheet';
import { Text } from '@/components/ui/Text';
import { toast } from '@/components/ui/Toast';
import { APP, DEMO } from '@/config/app';
import { CITIES, DESTINATIONS } from '@/data/destinations';
import { deleteServerAccount, exportMyData, goPublic, signOut, useAccount } from '@/features/auth/account';
import { DestinationSheet } from '@/features/destination/DestinationSheet';
import { a11y, LANGS, resolveLang, t as tx, useLangStore } from '@/i18n';
import { enter } from '@/motion/enter';
import { PressableScale } from '@/motion/PressableScale';
import { setAppSpace, useAppSpace } from '@/state/appSpace';
import { useCityId, useStore } from '@/state/store';
import { radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { useTour } from '@/features/tour/tourStore';
import { GlassLayer } from '@/components/ui/GlassLayer';

/**
 * Settings, in one place (the gear on your profile and at the top right of every tab root):
 * my account, privacy, notifications, security, language & preferences,
 * IRLY features, help, legal. Every row opens a screen or does something
 * real; nothing here only looks like a setting.
 */
export function SettingsSections() {
  const t = useTheme();
  const router = useRouter();
  const inGirl = useAppSpace() === 'girl';
  const account = useAccount();
  // The language the app is in: English or French (not chosen yet, the phone's).
  const lang = resolveLang(useLangStore((s) => s.setting));
  const setLang = useLangStore((s) => s.set);
  const cityId = useCityId();
  const city = CITIES[cityId];
  const dest = DESTINATIONS[city.destinationId];
  const hapticsOn = useStore((s) => s.hapticsOn);
  const setHaptics = useStore((s) => s.setHaptics);
  const setAppearance = useStore((s) => s.setAppearance);
  const [confirmDelete, setConfirmDelete] = useState(false);
  // One log out or deletion at a time, whatever is tapped and how fast.
  const leaving = useRef(false);
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [destSheet, setDestSheet] = useState(false);
  const downloadData = async () => {
    if (!account) {
      router.push('/account');
      return;
    }
    if (exporting) return;
    setExporting(true);
    try {
      const how = await exportMyData();
      toast(how === 'opened' ? 'Your data file is downloading' : 'Your data file is downloaded', 'check', 'positive');
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not prepare your data. Try again.', 'x', 'live');
    } finally {
      setExporting(false);
    }
  };

  // Every step of the sign-out has its own time limit (account.ts): this always finishes.
  const logOut = async () => {
    // A ref, not the state: two taps in the same frame both see signingOut === false.
    if (leaving.current) return;
    leaving.current = true;
    setSigningOut(true);
    try {
      const { serverEnded } = await signOut();
      toast(serverEnded ? 'Signed out' : 'Signed out on this phone', 'check', 'brand');
      goPublic();
    } catch (e) {
      // Still signed in (nothing was wiped): say so and let the member try again.
      toast(e instanceof Error ? e.message : 'Could not sign you out. Try again.', 'x', 'live');
      leaving.current = false;
      setSigningOut(false);
    }
  };

  // Server first, verified, then this phone: on any failure nothing is wiped and the member can retry.
  const deleteAccount = async () => {
    if (leaving.current) return;
    leaving.current = true;
    setDeleting(true);
    let filesQueued = 0;
    try {
      ({ filesQueued } = await deleteServerAccount());
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not delete your account. Try again.', 'x', 'live');
      leaving.current = false;
      setDeleting(false);
      return;
    }
    setDeleting(false);
    setConfirmDelete(false);
    // Files this phone could not remove are only queued on the server: never claim they are gone.
    toast(
      filesQueued > 0 ? 'Your account is deleted. Remaining files are removed from our servers automatically, usually within the hour.' : 'Your account has been deleted',
      'check',
      'live',
    );
    // The sheet is a native modal: it finishes closing before the screens change, or iOS can
    // leave it over the next screen.
    setTimeout(goPublic, 350);
  };

  const [langSheet, setLangSheet] = useState(false);
  const version = Constants.expoConfig?.version ?? '';
  return (
    <>
      <Section index={0} title="My account">
        {account ? (
          <>
            <SettingLink icon="send" label="Email" value={account.email ?? '—'} onPress={() => router.push('/account')} />
            <Divider inset={16} />
            <SettingLink icon="user" label="Edit profile" value="Photo, name, @username, bio" onPress={() => router.push('/edit-profile')} />
            <Divider inset={16} />
            <SettingLink icon="file" label="Download my data" value={exporting ? 'Preparing…' : 'A copy of what IRLY stores'} onPress={downloadData} />
            <Divider inset={16} />
            <SettingLink icon="arrowLeft" label="Sign out" value={signingOut ? 'Signing out…' : undefined} busy={signingOut} onPress={logOut} />
            <Divider inset={16} />
            <SettingLink icon="x" label="Delete account" danger onPress={() => setConfirmDelete(true)} />
          </>
        ) : (
          <>
            <SettingLink icon="user" label="Sign in or create an account" value="To share your profile" onPress={() => router.push('/account')} />
            <Divider inset={16} />
            <SettingLink icon="user" label="Edit profile" value="On this phone" onPress={() => router.push('/edit-profile')} />
          </>
        )}
      </Section>

      <Section index={1} title="Privacy">
        <SettingLink icon="eye" label="Who sees what" value="Profile, messages, live" onPress={() => router.push('/settings')} />
        <Divider inset={16} />
        <SettingLink icon="pin" label="Location" value="Neighbourhood at most" onPress={() => router.push('/settings')} />
        <Divider inset={16} />
        <SettingLink icon="x" label="Blocked members" onPress={() => router.push('/blocked')} />
      </Section>

      <Section index={2} title="Notifications">
        <SettingLink icon="bell" label="Notifications" value="In the app and on your phone" onPress={() => router.push('/settings')} />
      </Section>

      <Section index={3} title="Security">
        <SettingLink icon="lock" label="Sign-in & password" value={account ? 'Change your password' : 'Sign in first'} onPress={() => router.push('/account')} />
        <Divider inset={16} />
        <SettingLink icon="shield" label="Account compromised?" value="What to do" onPress={() => router.push('/support')} />
      </Section>

      <Section index={4} title="Language & preferences">
        <SettingLink icon="languages" label="Language" value={LANGS.find((l) => l.id === lang)?.label} onPress={() => setLangSheet(true)} />
        <Divider inset={16} />
        <SettingLink
          icon={t.mode === 'night' ? 'moon' : 'sun'}
          label="Appearance"
          value={t.mode === 'night' ? 'Dark' : 'Light'}
          onPress={() => setAppearance(t.mode === 'night' ? 'day' : 'night')}
        />
        <Divider inset={16} />
        <View style={[styles.settingRow]}>
          <Icon name="zap" size={18} color={t.c.text} />
          <Text variant="titleS" style={{ flex: 1 }}>
            Haptic feedback
          </Text>
          <Switch
            value={hapticsOn}
            onValueChange={setHaptics}
            trackColor={{ true: t.c.brand, false: t.c.overlay }}
            thumbColor="#FFFFFF"
            accessibilityLabel={a11y('Haptic feedback')}
          />
        </View>
        <Divider inset={16} />
        <SettingLink icon="globe" label="Destination" value={`${tx(dest.shortName)} · ${tx(city.name)}`} onPress={() => setDestSheet(true)} />
      </Section>

      <Section index={5} title="IRLY">
        <SettingLink icon="calendar" label="Calendar" value="Everything you're going to" onPress={() => router.push('/calendar')} />
        <Divider inset={16} />
        <SettingLink icon="bookmark" label="Saved" value="Plans, places, people" onPress={() => router.push('/saved')} />
        <Divider inset={16} />
        <SettingLink icon="briefcase" label="Professional profile" value="Networking" onPress={() => router.push('/network/profile')} />
        <Divider inset={16} />
        {/* The other space: IRLY Girl from Mixte (through its gate), back to IRLY Mixte from Girl. */}
        {inGirl ? (
          <SettingLink
            icon="globe"
            label="IRLY Mixte"
            value="Every kind of plan"
            onPress={() => {
              setAppSpace('mixte');
              toast('Back to IRLY', 'globe', 'brand');
            }}
          />
        ) : (
          <SettingLink icon="heartHandshake" label="IRLY Girl" value="Women only" onPress={() => router.push('/girl')} />
        )}
        <Divider inset={16} />
        <SettingLink icon="sparkles" label="Assistant" value="Ask or speak" onPress={() => router.push('/assistant')} />
        <Divider inset={16} />
        <SettingLink icon="orbit" label="What is IRLY?" value="Five scenes, 15 seconds" onPress={() => router.push('/story')} />
        <Divider inset={16} />
        {/* The visit of the Home again (features/tour): it starts by itself only once. */}
        <SettingLink
          icon="compass"
          label="Discover IRLY"
          value="The guided tour of the Home"
          onPress={() => {
            useTour.getState().start('settings');
            router.navigate('/(tabs)');
          }}
        />
        {DEMO ? (
          <>
            <Divider inset={16} />
            <SettingLink icon="palette" label="IRLY Design System" value="Tokens & components" onPress={() => router.push('/design-system')} />
          </>
        ) : null}
      </Section>

      <Section index={6} title="Help & support">
        <SettingLink icon="message" label="Help center & FAQ" onPress={() => router.push('/support')} />
        <Divider inset={16} />
        <SettingLink icon="send" label="Contact support" value={APP.supportEmail} onPress={() => Linking.openURL(`mailto:${APP.supportEmail}`).catch(() => toast(tx('No email app found. Write to {email}', { email: APP.supportEmail }), 'x', 'live'))} />
        <Divider inset={16} />
        <SettingLink icon="wrench" label="Report a problem" onPress={() => router.push('/support?kind=problem' as never)} />
        <Divider inset={16} />
        <SettingLink icon="flag" label="Report a member" value="Safety" onPress={() => router.push('/support?kind=safety' as never)} />
        <Divider inset={16} />
        <SettingLink icon="users" label="Community Guidelines" onPress={() => router.push('/legal/guidelines')} />
      </Section>

      <Section index={7} title="Legal">
        <SettingLink icon="shield" label="Privacy Policy" onPress={() => router.push('/legal/privacy')} />
        <Divider inset={16} />
        <SettingLink icon="file" label="Terms of Use" onPress={() => router.push('/legal/terms')} />
        <Divider inset={16} />
        <SettingLink icon="users" label="Community Guidelines" onPress={() => router.push('/legal/guidelines')} />
        <Divider inset={16} />
        <View style={styles.settingRow}>
          <Icon name="idCard" size={18} color={t.c.text} />
          <Text variant="titleS" style={{ flex: 1 }}>
            Version
          </Text>
          <Text variant="bodyS" tone="tertiary">
            {version}
          </Text>
        </View>
      </Section>

      <Section index={8} title="Follow IRLY">
        <SettingLink icon="camera" label="Instagram" value="@irlyofficial" onPress={() => Linking.openURL(APP.instagram).catch(() => toast(tx('Could not open'), 'x', 'live'))} />
        <Divider inset={16} />
        <SettingLink icon="music" label="TikTok" value="@irlyofficial" onPress={() => Linking.openURL(APP.tiktok).catch(() => toast(tx('Could not open'), 'x', 'live'))} />
      </Section>

      <Sheet visible={langSheet} onClose={() => setLangSheet(false)} title="Language">
        <View style={{ paddingHorizontal: space.gutter }}>
          {LANGS.map((l, n) => (
            <View key={l.id}>
              {n ? <Divider /> : null}
              <PressableScale
                haptic="select"
                onPress={() => {
                  setLang(l.id);
                  setLangSheet(false);
                }}
                style={styles.settingRow}
                accessibilityRole="radio"
                accessibilityState={{ selected: lang === l.id }}
              >
                <Text variant="titleS" style={{ flex: 1 }} raw>
                  {l.label}
                </Text>
                {lang === l.id ? <Icon name="check" size={18} color={t.c.text} /> : null}
              </PressableScale>
            </View>
          ))}
        </View>
      </Sheet>
      <DestinationSheet visible={destSheet} onClose={() => setDestSheet(false)} />
      <Sheet
        visible={confirmDelete}
        // A deletion under way keeps its sheet (and its spinner) until the server answers.
        onClose={() => !deleting && setConfirmDelete(false)}
        title="Delete your IRLY account?"
        subtitle="This cannot be undone."
      >
        <View style={{ paddingHorizontal: space.gutter, gap: 10 }}>
          <Animated.View entering={enter.pop(0, 80)} style={[styles.warning, { backgroundColor: t.c.overlay }]}>
            <Icon name="x" size={22} color={t.c.critical} />
          </Animated.View>
          <Text variant="body" tone="secondary">
            Your profile, photos, professional and IRLY Girl profiles, messages, posts, comments, connections, matches and notifications are deleted from IRLY’s
            servers, and you are signed out on this phone. Communities you own pass to another member. Content already reported to moderators is kept for review.
          </Text>
          <Text variant="body" tone="secondary">
            Plans you created are deleted too: people going to an upcoming one are told.
          </Text>
          <Text variant="caption" tone="tertiary">
            Want a copy first? Use “Download my data”.
          </Text>
          <Button
            label="Delete my account"
            full
            haptic="warning"
            variant="danger"
            loading={deleting}
            onPress={deleteAccount}
          />
          {/* A deletion under way cannot be called back: Cancel waits for its answer. */}
          <Button label="Cancel" variant="ghost" full disabled={deleting} onPress={() => setConfirmDelete(false)} />
        </View>
      </Sheet>
    </>
  );
}

function Section({ index, title, children }: { index: number; title: string; children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <Animated.View entering={reduced ? undefined : enter.rise(index, 60)} style={styles.section}>
      <SectionHeader title={title} />
      <View style={[styles.group, { backgroundColor: 'transparent', overflow: 'hidden', borderColor: 'transparent' }]}><GlassLayer radius={radius.lg} />{children}</View>
    </Animated.View>
  );
}

export function SettingLink({ icon, label, value, onPress, danger, busy }: { icon: IconName; label: string; value?: string; onPress: () => void; danger?: boolean; busy?: boolean }) {
  const t = useTheme();
  return (
    <PressableScale
      haptic="select"
      scaleTo={0.98}
      onPress={onPress}
      style={styles.settingRow}
      accessibilityLabel={value ? `${label}, ${value}` : label}
    >
      <Icon name={icon} size={18} color={danger ? t.c.critical : t.c.text} />
      {/* A long label (« Se connecter ou créer un compte » next to its hint) takes two lines and the row grows, never past its edges. */}
      <Text variant="titleS" color={danger ? t.c.critical : undefined} numberOfLines={2} style={styles.label}>
        {label}
      </Text>
      {value ? (
        <Text variant="bodyS" tone="tertiary" numberOfLines={1} style={styles.value}>
          {value}
        </Text>
      ) : null}
      {/* Under way (log out): a spinner fades in where the chevron was. */}
      {busy ? (
        <Animated.View entering={FadeIn.duration(160)}>
          <ActivityIndicator size="small" color={t.c.textSecondary} />
        </Animated.View>
      ) : (
        <Icon name="chevronRight" size={16} color={t.c.textTertiary} />
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  // Both start from their natural width; when the row is short of room the hint gives way twice as fast as the label.
  label: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  value: { maxWidth: '42%', flexShrink: 2, minWidth: 0, textAlign: 'right' },
  section: { marginBottom: space[8] },
  group: { marginHorizontal: space.gutter, borderRadius: radius.lg, borderWidth: StyleSheet.hairlineWidth * 2, overflow: 'hidden' },
  warning: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 8, minHeight: 56 },
});
