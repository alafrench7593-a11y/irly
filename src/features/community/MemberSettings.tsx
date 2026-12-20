import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PageHeader } from '@/components/navigation/Headers';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { toast } from '@/components/ui/Toast';
import { Ambient } from '@/components/visual/Ambient';
import { confirm } from '@/lib/confirm';
import { useBusy } from '@/lib/useBusy';
import { layout, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { deleteCommunity, leaveCommunity, useCommunity } from './data';
import { isManager, useMyRights } from './governance';
import { useChannels, useCommunityExtras } from './groups';
import { ChannelsSheet, HostTools, NotifyPrefs } from './GroupsUI';
import { IrlyTools } from './IrlyTools';

/**
 * A member's « Settings » for one community, opened from the gear on its page:
 * my notifications, the team's tools (manage, notify all, moderators, IRLY's),
 * then leave or delete. The page itself keeps only who the community is and its posts.
 */
export function MemberSettingsScreen({ id }: { id: string }) {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { detail: c, loading } = useCommunity(id);
  const { rights: my } = useMyRights(id);
  const extras = useCommunityExtras(id);
  const owner = useBusy<'leave' | 'delete'>();
  const { channels } = useChannels(id);
  const [categories, setCategories] = useState(false);

  if (!c) {
    return (
      <View style={[styles.root, styles.centered, { backgroundColor: t.c.bg }]}>
        <Ambient />
        {loading ? <ActivityIndicator color={t.c.text} /> : <Text tone="secondary">This community is not available.</Text>}
        <PageHeader title="Settings" />
      </View>
    );
  }

  const canModerate = c.myRole === 'owner' || c.myRole === 'moderator' || extras.rights.canModerate || my.canModerate;
  const leave = () =>
    owner.isRunning() ||
    confirm('Leave this community?', () =>
      void owner.run('leave', () =>
        leaveCommunity(c.id)
          .then(() => {
            toast('You left the community', 'check', 'brand');
            if (router.canGoBack()) router.back();
          })
          .catch((e) => toast(e instanceof Error ? e.message : 'Could not leave', 'x', 'live')),
      ),
    );
  const remove = () =>
    owner.isRunning() ||
    confirm('Delete this community? It disappears for everyone, and its chat leaves every inbox.', () =>
      void owner.run('delete', () =>
        deleteCommunity(c.id)
          .then(() => {
            toast('Community deleted', 'check', 'brand');
            router.dismissTo('/communities');
          })
          .catch((e) => toast(e instanceof Error ? e.message : 'Could not delete', 'x', 'live')),
      ),
    );

  return (
    <View style={[styles.root, { backgroundColor: t.c.bg }]}>
      <Ambient />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + layout.headerHeight + 28, paddingBottom: insets.bottom + 48, gap: space[6] }}>
        {c.isMember ? (
          <View style={[styles.pad, styles.section]}>
            <Text variant="label">My notifications</Text>
            <NotifyPrefs communityId={c.id} prefs={extras.prefs} onChanged={extras.reload} />
          </View>
        ) : null}

        {isManager(my) || canModerate ? (
          <View style={[styles.pad, styles.section]}>
            <Text variant="label">The team</Text>
            {/* Name, tagline, welcome, description and rules: straight to their form (the last tab of Manage). */}
            {my.canSettings ? <Button label="Edit the name and description" icon="edit" variant="secondary" full onPress={() => router.push(`/community/manage/${c.id}?section=settings`)} /> : null}
            {isManager(my) ? <Button label="Manage the community" icon="settings" variant="secondary" full onPress={() => router.push(`/community/manage/${c.id}`)} /> : null}
            {/* The post categories (« General » and the others) moved here from the Posts tab. */}
            {canModerate ? <Button label="Categories" icon="settings" variant="secondary" full onPress={() => setCategories(true)} /> : null}
          </View>
        ) : null}
        {canModerate ? <ChannelsSheet visible={categories} communityId={c.id} channels={channels} onClose={() => setCategories(false)} onRemoved={() => undefined} /> : null}
        <HostTools communityId={c.id} name={c.name} rights={extras.rights} onChanged={extras.reload} />
        {my.canIrly ? <IrlyTools communityId={c.id} name={c.name} onChanged={extras.reload} /> : null}

        {c.isMember && !(c.myRole === 'owner' && c.official) ? (
          <View style={[styles.pad, styles.section]}>
            {c.myRole === 'owner' ? (
              <Button label="Delete" variant="danger" full loading={owner.busy === 'delete'} disabled={owner.busy !== null} onPress={remove} />
            ) : (
              <Button label="Leave" variant="secondary" full loading={owner.busy === 'leave'} disabled={owner.busy !== null} onPress={leave} />
            )}
          </View>
        ) : null}
      </ScrollView>
      <PageHeader title={c.name} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  centered: { alignItems: 'center', justifyContent: 'center' },
  pad: { paddingHorizontal: space.gutter },
  section: { gap: 10, alignItems: 'stretch' },
});
