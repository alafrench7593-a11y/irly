import { useLocalSearchParams, useRouter } from 'expo-router';
import { useStore } from '@/state/store';
import { AppleLogo, GoogleG } from '@/brand/ProviderLogos';
import { t as tx, a11y } from '@/i18n';
import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import * as Linking from 'expo-linking';
import { Page } from '@/components/layout/Page';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { toast } from '@/components/ui/Toast';
import {
  authMessage,
  completeFromUrl,
  sendCode,
  sendPasswordReset,
  sendPhoneCode,
  signInWithPassword,
  handledAuthUrls,
  resumeProfile,
  signInWithProvider,
  goPublic,
  signOut,
  signUpWithPassword,
  updatePassword,
  useAccount,
  verifyCode,
  verifyPhoneCode,
} from '@/features/auth/account';
import { isValidEmail, MESSAGES, PASSWORD_MIN, returnLinkError } from '@/features/auth/signup';
import { APP } from '@/config/app';
import { track } from '@/lib/analytics';
import { enabledProviders, hasBackend } from '@/lib/supabase';
import { haptic } from '@/motion/haptics';
import { font, radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { GlassLayer } from '@/components/ui/GlassLayer';
import { enter } from '@/motion/enter';
import { SpaceFlavor } from '@/theme/space';

/** An example number in the country shown (the code is typed with the number). */
const PHONE_EXAMPLE: Partial<Record<string, string>> = { emirates: '+971 50 123 4567', bali: '+62 812 3456 7890', thailand: '+66 81 234 5678' };

const PHONE = /^\+?\d[\d\s-]{7,16}$/;

type Mode = 'choose' | 'email' | 'link' | 'code' | 'forgot' | 'phone' | 'phoneCode' | 'reset';

/**
 * Your IRLY account: Apple, Google, email (password or a sign-in link) or
 * phone. Sessions persist and refresh on their own; signing in publishes the
 * signup profile so matches, chats and plans are real and shared.
 */

const handledUrls = handledAuthUrls;
export default function AccountRoute() {
  // Opened from IRLY Girl, the page wears the Girl look (cosmetic only, see theme/space).
  return (
    <SpaceFlavor>
      <AccountScreen />
    </SpaceFlavor>
  );
}

function AccountScreen() {
  const t = useTheme();
  const router = useRouter();
  const account = useAccount();
  const onboarded = useStore((s) => s.onboarded);
  const cityId = useStore((s) => s.cityId);
  const destinationId = useStore((s) => s.destinationId);
  const params = useLocalSearchParams<{ reset?: string; from?: string }>();
  const fromOnboarding = params.from === 'onboarding';
  const [mode, setMode] = useState<Mode>(params.reset ? 'reset' : 'choose');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [creating, setCreating] = useState(fromOnboarding);
  const [busy, setBusy] = useState(false);
  // A ref, not the state: two taps in the same frame both see busy === false.
  const inFlight = useRef(false);
  const url = Linking.useURL();
  // Only offer Apple / Google when they are switched on in Supabase.
  const [providers, setProviders] = useState<{ apple: boolean; google: boolean; phone: boolean } | null>(null);
  useEffect(() => {
    enabledProviders().then(setProviders);
  }, []);

  // Coming back from an email link or Apple/Google in the app.
  useEffect(() => {
    // Linking.useURL() returns the launch link on every visit: handle each link once
    // (replaying it signed people back in after Sign out, or reused a spent token).
    if (!url || handledUrls.has(url)) return;
    handledUrls.add(url);
    // An expired or already-used link comes back as #error=…&error_description=…: said in plain words, never the server's text.
    const failed = returnLinkError(url);
    if (failed) {
      toast(failed, 'x', 'live');
      return;
    }
    // A ?code= (PKCE) or an older #access_token= link: completeFromUrl only follows one this
    // device asked for, and says nothing about a link it ignores.
    if (/[?&]code=|[#&]access_token=/.test(url)) {
      completeFromUrl(url)
        .then((how) => {
          if (!how) return;
          if (how === 'recovery') setMode('reset');
          else toast("You're signed in", 'check', 'positive');
        })
        .catch((e) => toast(authMessage(e), 'x', 'live'));
    }
  }, [url]);

  const act = async (fn: () => Promise<void>) => {
    // One request at a time: a second tap never sends a second sign-up or code.
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    try {
      await fn();
    } catch (e) {
      toast(authMessage(e), 'x', 'live');
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  const done = (how: string) => {
    haptic('success');
    track(creating ? 'SIGNUP' : 'LOGIN', { method: how });
    toast("You're signed in", 'check', 'positive');
    if (fromOnboarding) router.replace('/onboarding/communities');
    else if (router.canGoBack()) router.back();
  };

  const input = [styles.input, { color: t.c.text, backgroundColor: t.c.glass, borderColor: t.c.line }];
  // Return on the email goes to the password; Return on the password signs in.
  const passwordRef = useRef<TextInput>(null);
  const validEmail = isValidEmail(email);
  // Said under the field once something is typed, instead of a button that stays grey without a reason.
  const emailHint = email.trim().length > 3 && !validEmail ? MESSAGES.invalidEmail : null;
  const passwordHint = creating && password.length > 0 && password.length < PASSWORD_MIN ? MESSAGES.passwordTooShort : null;
  const canSubmitPassword = validEmail && password.length >= (creating ? 8 : 1);
  const submitPassword = () => {
    if (!canSubmitPassword) return;
    act(async () => {
      if (creating) {
        const confirm = await signUpWithPassword(email, password);
        if (confirm) {
          track('SIGNUP', { method: 'password' });
          toast('Check your inbox to confirm your email', 'send', 'brand');
          setMode('code');
          return;
        }
        done('password');
      } else {
        await signInWithPassword(email, password);
        done('password');
      }
    });
  };

  if (!hasBackend) {
    return (
      <Page title="Account" subtitle="Accounts aren't available in this version of IRLY.">
        <View />
      </Page>
    );
  }

  if (account && mode === 'reset') {
    const savePassword = () => {
      if (password.length < 8) return;
      act(async () => {
        await updatePassword(password);
        toast('Password updated', 'check', 'positive');
        setMode('choose');
        setPassword('');
      });
    };
    return (
      <Page overline="IRLY account" title="New password" subtitle="Choose a new password for your account.">
        <View style={styles.body}>
          <TextInput value={password} onChangeText={setPassword} placeholder={tx('New password (8+ characters)')} placeholderTextColor={t.c.textTertiary} secureTextEntry autoComplete="new-password" textContentType="newPassword" returnKeyType="done" onSubmitEditing={savePassword} style={input} accessibilityLabel={a11y('New password')} />
          <Button label="Save password" icon="check" full loading={busy} disabled={password.length < 8} onPress={savePassword} />
        </View>
      </Page>
    );
  }

  if (account) {
    return (
      <Page overline="Signed in" title="Your account" subtitle={account.email}>
        <View style={styles.body}>
          <Animated.View entering={enter.rise(0, 60)} style={[styles.note, { backgroundColor: 'transparent', overflow: 'hidden' }]}>
            <GlassLayer radius={radius.lg} />
            <Animated.View entering={enter.pop(2, 60)}>
              <Icon name="check" size={18} color={t.c.positive} />
            </Animated.View>
            <Text variant="body" style={{ flex: 1 }}>
              Your profile, matches, chats and sessions are saved on the IRLY server.
            </Text>
          </Animated.View>
          <Animated.View entering={enter.rise(1, 60)} style={styles.stack}>
            {onboarded && cityId ? (
              <Button label="Continue to IRLY" icon="arrowRight" full onPress={() => router.replace(fromOnboarding ? '/onboarding/communities' : '/(tabs)')} />
            ) : (
              <>
                <Text variant="body" tone="secondary">
                  One more step: finish your profile so people can find you.
                </Text>
                <Button
                  label="Finish my profile"
                  icon="arrowRight"
                  full
                  loading={busy}
                  onPress={() =>
                    act(async () => {
                      // A profile already on the server comes back (signed in on a new phone):
                      // straight to the app, never through sign-up again.
                      if (await resumeProfile(account.userId)) router.replace('/(tabs)');
                      else router.replace('/welcome');
                    })
                  }
                />
              </>
            )}
          </Animated.View>
          <Animated.View entering={enter.rise(2, 60)} style={styles.stack}>
            <Button label="Change password" variant="secondary" icon="key" onPress={() => setMode('reset')} />
            <Button
              label="Sign out"
              variant="secondary"
              icon="arrowLeft"
              loading={busy}
              onPress={() =>
                act(async () => {
                  // Same as Log out in Settings: session ended, this phone wiped, history reset.
                  const { serverEnded } = await signOut();
                  toast(serverEnded ? 'Signed out' : 'Signed out on this phone', 'check', 'brand');
                  goPublic();
                })
              }
            />
          </Animated.View>
        </View>
      </Page>
    );
  }

  const titles: Record<Mode, [string, string]> = {
    choose: ['Join IRLY', 'Create your account to meet people, join activities and discover your city.'],
    email: [creating ? 'Create your account' : 'Sign in with email', creating ? 'Create your account to meet people, join activities and discover your city.' : 'Welcome back.'],
    link: ['Email me a link', 'No password: we email you a sign-in link.'],
    code: ['Check your email', tx('Sent to {email}. Open the link on this device, or enter the 6-digit code if the email shows one.', { email: email.trim() })],
    forgot: ['Forgot your password?', 'We email you a link to choose a new one.'],
    phone: ['Sign in with your phone', 'We text you a 6-digit code.'],
    phoneCode: ['Enter the code', tx('Sent to {phone}.', { phone: phone.trim() })],
    reset: ['New password', 'Open the reset link from your email on this device first.'],
  };

  return (
    <Page overline="IRLY account" title={titles[mode][0]} subtitle={titles[mode][1]}>
      <Animated.View key={mode} entering={FadeIn.duration(220)} style={styles.body}>
        {mode === 'choose' ? (
          <>
            {/* Apple: the native sheet on iPhone (the web flow would need a Services ID and secret key). */}
            {providers?.apple && Platform.OS === 'ios' ? <Button label="Continue with Apple" variant="inverse" leading={(c) => <AppleLogo size={18} color={c} />} full loading={busy} onPress={() => act(() => signInWithProvider('apple'))} /> : null}
            {/* App Store rule 4.8: on iPhone, Google sign-in is only offered next to Sign in with Apple. */}
            {providers?.google && (Platform.OS !== 'ios' || providers.apple) ? <Button label="Continue with Google" leading={() => <GoogleG size={18} />} full variant="secondary" loading={busy} onPress={() => act(() => signInWithProvider('google'))} /> : null}
            {providers?.phone ? <Button label="Continue with phone" icon="message" full variant="secondary" onPress={() => setMode('phone')} /> : null}
            {providers?.apple || providers?.google || providers?.phone ? (
              <View style={styles.or}>
                <View style={[styles.orLine, { backgroundColor: t.c.line }]} />
                <Text variant="caption" tone="tertiary">
                  or with your email
                </Text>
                <View style={[styles.orLine, { backgroundColor: t.c.line }]} />
              </View>
            ) : null}
          </>
        ) : null}

        {/* Email and password, right on the first screen. */}
        {mode === 'choose' || mode === 'email' ? (
          <>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder={tx('you@email.com')}
              placeholderTextColor={t.c.textTertiary}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              submitBehavior="submit"
              blurOnSubmit={false}
              onSubmitEditing={() => passwordRef.current?.focus()}
              style={input}
              accessibilityLabel={a11y('Email')}
            />
            {emailHint ? (
              <Text variant="caption" tone="critical" accessibilityLiveRegion="polite">
                {emailHint}
              </Text>
            ) : null}
            <TextInput
              ref={passwordRef}
              value={password}
              onChangeText={setPassword}
              placeholder={tx(creating ? 'Password (8+ characters)' : 'Password')}
              placeholderTextColor={t.c.textTertiary}
              secureTextEntry
              autoComplete={creating ? 'new-password' : 'current-password'}
              textContentType={creating ? 'newPassword' : 'password'}
              returnKeyType="go"
              onSubmitEditing={submitPassword}
              style={input}
              accessibilityLabel={a11y('Password')}
            />
            {passwordHint ? (
              <Text variant="caption" tone="critical" accessibilityLiveRegion="polite">
                {passwordHint}
              </Text>
            ) : null}
            <Button
              label={creating ? 'Create account' : 'Sign in'}
              icon="check"
              full
              loading={busy}
              disabled={!canSubmitPassword}
              onPress={submitPassword}
            />
            <Button label={creating ? 'I already have an account' : 'Create an account'} variant="ghost" onPress={() => setCreating(!creating)} />
            {!creating ? <Button label="Forgot password?" variant="ghost" onPress={() => setMode('forgot')} /> : null}
            <Button label="Email me a sign-in link instead" variant="ghost" onPress={() => setMode('link')} />
          </>
        ) : null}

        {mode === 'link' || mode === 'forgot' ? (
          <>
            <TextInput value={email} onChangeText={setEmail} placeholder={tx('you@email.com')} placeholderTextColor={t.c.textTertiary} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" textContentType="emailAddress" returnKeyType="done" style={input} accessibilityLabel={a11y('Email')} />
            {emailHint ? (
              <Text variant="caption" tone="critical" accessibilityLiveRegion="polite">
                {emailHint}
              </Text>
            ) : null}
            <Button
              label={mode === 'link' ? 'Email me a sign-in link' : 'Send reset link'}
              icon="send"
              full
              loading={busy}
              disabled={!validEmail}
              onPress={() =>
                act(async () => {
                  if (mode === 'link') {
                    await sendCode(email);
                    setMode('code');
                  } else {
                    await sendPasswordReset(email);
                    toast('Email sent. Open the link to choose a new password', 'send', 'brand');
                    setMode('email');
                  }
                  haptic('success');
                })
              }
            />
          </>
        ) : null}

        {mode === 'code' ? (
          <>
            <TextInput value={code} onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 6))} placeholder={tx('123456')} placeholderTextColor={t.c.textTertiary} keyboardType="number-pad" autoComplete="one-time-code" textContentType="oneTimeCode" style={[input, styles.code]} accessibilityLabel={a11y('6-digit code')} />
            <Button label="Sign in" icon="check" full loading={busy} disabled={code.length < 6} onPress={() => act(async () => (await verifyCode(email, code), done('email_code')))} />
            <Button label="Send a new email" variant="ghost" onPress={() => act(() => sendCode(email))} />
          </>
        ) : null}

        {mode === 'phone' ? (
          <>
            <TextInput value={phone} onChangeText={setPhone} placeholder={(destinationId && PHONE_EXAMPLE[destinationId]) || '+971 50 123 4567'} placeholderTextColor={t.c.textTertiary} keyboardType="phone-pad" autoComplete="tel" textContentType="telephoneNumber" style={input} accessibilityLabel={a11y('Phone number')} />
            <Button
              label="Text me a code"
              icon="send"
              full
              loading={busy}
              disabled={!PHONE.test(phone.trim())}
              onPress={() =>
                act(async () => {
                  await sendPhoneCode(phone);
                  setMode('phoneCode');
                })
              }
            />
          </>
        ) : null}

        {mode === 'phoneCode' ? (
          <>
            <TextInput value={code} onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 6))} placeholder={tx('123456')} placeholderTextColor={t.c.textTertiary} keyboardType="number-pad" autoComplete="one-time-code" textContentType="oneTimeCode" style={[input, styles.code]} accessibilityLabel={a11y('6-digit code')} />
            <Button label="Sign in" icon="check" full loading={busy} disabled={code.length < 6} onPress={() => act(async () => (await verifyPhoneCode(phone, code), done('phone')))} />
          </>
        ) : null}

        {mode !== 'choose' && mode !== 'email' ? <Button label="Other ways to sign in" variant="ghost" icon="arrowLeft" onPress={() => setMode('choose')} /> : null}
        {fromOnboarding && mode === 'choose' ? <Button label="Not now" variant="ghost" onPress={() => router.replace('/(tabs)')} /> : null}

        <Text variant="caption" tone="tertiary">
          {tx('By continuing you confirm you are {age} or older and accept the', { age: APP.minimumAge })}{' '}
          <Text variant="caption" style={{ textDecorationLine: 'underline' }} onPress={() => router.push('/legal/terms')} accessibilityRole="link">
            Terms of Use
          </Text>
          {', '}
          <Text variant="caption" style={{ textDecorationLine: 'underline' }} onPress={() => router.push('/legal/guidelines')} accessibilityRole="link">
            Community Guidelines
          </Text>
          {tx(' and ')}
          <Text variant="caption" style={{ textDecorationLine: 'underline' }} onPress={() => router.push('/legal/privacy')} accessibilityRole="link">
            Privacy Policy
          </Text>
          {tx('. You can delete your account anytime in Settings.')}
        </Text>
      </Animated.View>
    </Page>
  );
}

const styles = StyleSheet.create({
  or: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 4 },
  orLine: { flex: 1, height: StyleSheet.hairlineWidth * 2 },
  body: { paddingHorizontal: space.gutter, gap: 12 },
  stack: { gap: 12 },
  input: { height: 56, borderRadius: radius.lg, borderWidth: 1, paddingHorizontal: 16, fontFamily: font.medium, fontSize: 17 },
  code: { letterSpacing: 8, fontSize: 24, textAlign: 'center' },
  note: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16, borderRadius: radius.lg },
});
