import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Page } from '@/components/layout/Page';
import { Avatar } from '@/components/ui/Avatar';
import { Field } from '@/components/ui/Controls';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { t as tx } from '@/i18n';
import { toast } from '@/components/ui/Toast';
import { useServerInbox } from '@/features/server/chat';
import { openDirect, copyLink, shareNative, shareToChat, type TargetType } from '@/features/server/engage';
import { useFriends } from '@/features/server/social';
import { hueOf } from '@/lib/format';
import { haptic } from '@/motion/haptics';
import { PressableScale } from '@/motion/PressableScale';
import { radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { GlassLayer } from '@/components/ui/GlassLayer';

/**
 * Share anything: to a friend (opens or reuses your private chat), to any
 * chat you're in (groups, communities, activities), or out of IRLY with a
 * link. The message points at the one canonical item, never a copy.
 */
export default function ShareScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ type: TargetType; id: string; title?: string }>();
  const target = { type: params.type, id: params.id, title: params.title };
  const { conversations } = useServerInbox();
  const { friends } = useFriends();
  const [sent, setSent] = useState<Record<string, boolean>>({});

  const mark = (key: string) => {
    haptic('success');
    setSent((s) => ({ ...s, [key]: true }));
  };

  // A fast double tap must not post the share twice.
  const sending = useRef(new Set<string>());
  const once = async (key: string, send: () => Promise<void>) => {
    if (sending.current.has(key) || sent[key]) return;
    sending.current.add(key);
    try {
      await send();
      mark(key);
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not send', 'x', 'live');
    } finally {
      sending.current.delete(key);
    }
  };

  const toChat = (id: string) => once(id, () => shareToChat(id, target));

  const toFriend = (userId: string) =>
    once(userId, async () => {
      const conv = await openDirect(userId);
      await shareToChat(conv, target);
    });

  // One search over everything, and communities first: they are what people share into most.
  const [q, setQ] = useState('');
  const match = (name: string) => !q.trim() || name.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase());
  const accepted = friends.filter((f) => f.status === 'accepted' && match(f.firstName));
  const { communities, chats } = useMemo(() => {
    const shown = conversations.filter((c) => match(c.title));
    return { communities: shown.filter((c) => c.kind === 'community'), chats: shown.filter((c) => c.kind !== 'community') };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversations, q]);
  const nothing = !!q.trim() && !accepted.length && !communities.length && !chats.length;

  return (
    <Page overline="Share" title={params.title || 'Share'} subtitle="Send it to someone, or anywhere outside IRLY.">
      <View style={styles.body}>
        <View style={styles.quick}>
          <Quick icon="share" label="Share…" onPress={() => shareNative(target).catch(() => undefined)} />
          <Quick
            icon="link"
            label="Copy link"
            onPress={() =>
              copyLink(target)
                .then(() => toast('Link copied', 'link', 'brand'))
                .catch(() => toast('Could not copy the link', 'x', 'live'))
            }
          />
        </View>

        {conversations.length || friends.length ? (
          <Field icon="search" placeholder="Search a community, a friend or a chat" value={q} onChangeText={setQ} autoCorrect={false} autoCapitalize="none" returnKeyType="search" accessibilityLabel="Search a community, a friend or a chat" />
        ) : null}

        {nothing ? (
          <Text variant="bodyS" tone="secondary">
            {tx('Nothing found for “{q}”', { q: q.trim() })}
          </Text>
        ) : null}

        {communities.length ? (
          <View style={{ gap: 10 }}>
            <Text variant="label" tone="secondary">
              Communities
            </Text>
            {communities.map((c) => (
              <Row key={c.id} title={c.title} subtitle="Community" done={sent[c.id]} onPress={() => toChat(c.id)} avatar={c.title} />
            ))}
          </View>
        ) : null}

        {accepted.length ? (
          <View style={{ gap: 10 }}>
            <Text variant="label" tone="secondary">
              Friends
            </Text>
            {accepted.map((f) => (
              <Row key={f.userId} title={f.firstName} subtitle="Private message" done={sent[f.userId]} onPress={() => toFriend(f.userId)} avatar={f.firstName} />
            ))}
          </View>
        ) : null}

        {chats.length ? (
          <View style={{ gap: 10 }}>
            <Text variant="label" tone="secondary">
              Chats and groups
            </Text>
            {chats.map((c) => (
              <Row
                key={c.id}
                title={c.title}
                subtitle={c.kind === 'event' ? 'Activity chat' : 'Private'}
                done={sent[c.id]}
                onPress={() => toChat(c.id)}
                avatar={c.title}
              />
            ))}
          </View>
        ) : null}

        {conversations.length ? null : (
          <View style={[styles.note, { backgroundColor: 'transparent', overflow: 'hidden' }]}>
            <GlassLayer radius={radius.lg} />
            <Text variant="bodyS" tone="secondary">
              Your chats appear here once you sign in, join an activity or follow people.
            </Text>
            <PressableScale onPress={() => router.push('/account')} haptic="select" accessibilityLabel="Sign in">
              <Text variant="label">Sign in</Text>
            </PressableScale>
          </View>
        )}
      </View>
    </Page>
  );
}

function Quick({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  const t = useTheme();
  return (
    <PressableScale onPress={onPress} haptic="select" style={[styles.quickItem, { backgroundColor: 'transparent', overflow: 'hidden' }]} accessibilityLabel={label}>
      <GlassLayer radius={radius.lg} />
      <Icon name={icon} size={20} color={t.c.text} />
      <Text variant="label">{label}</Text>
    </PressableScale>
  );
}

function Row({ title, subtitle, done, onPress, avatar }: { title: string; subtitle: string; done?: boolean; onPress: () => void; avatar: string }) {
  const t = useTheme();
  return (
    <View style={styles.row}>
      <Avatar name={avatar} hue={hueOf(avatar)} size={40} />
      <View style={{ flex: 1 }}>
        <Text variant="titleS" numberOfLines={1}>
          {title}
        </Text>
        <Text variant="caption" tone="tertiary">
          {subtitle}
        </Text>
      </View>
      <PressableScale
        onPress={onPress}
        disabled={done}
        haptic="select"
        style={[styles.send, { backgroundColor: done ? t.c.surface : t.c.brand }]}
        accessibilityLabel={done ? 'Sent' : tx('Send to {name}', { name: title })}
      >
        <Text variant="label" color={done ? t.c.text : t.c.onBrand}>
          {done ? 'Sent' : 'Send'}
        </Text>
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { paddingHorizontal: space.gutter, gap: space[6] },
  quick: { flexDirection: 'row', gap: 10 },
  quickItem: { flex: 1, alignItems: 'center', gap: 8, paddingVertical: 16, borderRadius: radius.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  send: { paddingHorizontal: 16, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  note: { padding: 16, borderRadius: radius.lg, gap: 10 },
});
