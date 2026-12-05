import { memo, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Chip, SectionHeader } from '@/components/ui/Controls';
import { useRouter } from 'expo-router';
import type { CityId } from '@/data/types';
import { Composer, GoLiveCard, ServerFeed } from '@/features/live/LiveScreen';
import type { IconName } from '@/components/ui/Icon';
import { tourTarget, useTourStage } from '@/features/tour/tourStore';
import { space } from '@/theme/tokens';

/** What the member is about to write: only the words waiting in the field change. */
const STARTERS: { label: string; icon: IconName; placeholder: string }[] = [
  { label: 'Ask a question', icon: 'question', placeholder: 'Ask your question…' },
  { label: 'Suggest an outing', icon: 'calendar', placeholder: 'What do you want to do, and when?' },
  { label: 'Share an experience', icon: 'sparkles', placeholder: 'Tell what you lived…' },
];

/**
 * The news feed on the Home: the Live's own feed and composer
 * (features/live/LiveScreen), not a second one. « What's new? » opens the
 * same composer as the Live tab; the posts are the same records, read once
 * for both, with their likes, comments, report, block, edit and delete.
 */
export const HomeFeed = memo(function HomeFeed({ cityId, columns = 1 }: { cityId: CityId; columns?: number }) {
  const router = useRouter();
  const [composer, setComposer] = useState<null | { mode: 'now' | 'post'; placeholder?: string }>(null);
  // The visit's last step, « Post an introduction »: the same composer, with the words to start from.
  const postAsked = useTourStage((s) => s.postAsked);
  const answered = useRef(postAsked);
  useEffect(() => {
    if (postAsked === answered.current) return;
    answered.current = postAsked;
    setComposer({ mode: 'now', placeholder: 'Introduce yourself: where you come from, what you like…' });
  }, [postAsked]);
  return (
    <View>
      <SectionHeader overline="Last 24 hours" title="News feed" action="Live" onAction={() => router.push('/live')} />
      {/* What the visit of the Home lights for « Post in the news feed » (features/tour). */}
      <View ref={tourTarget('feed')} collapsable={false}>
        <GoLiveCard prompt="What's new?" overline="Share with your city" onText={() => setComposer({ mode: 'now' })} onPhoto={() => setComposer({ mode: 'post' })} />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.starters}>
        {STARTERS.map((s) => (
          <Chip key={s.label} size="sm" label={s.label} icon={s.icon} onPress={() => setComposer({ mode: 'now', placeholder: s.placeholder })} />
        ))}
      </ScrollView>
      <ServerFeed cityId={cityId} columns={columns} home />
      <Composer visible={composer !== null} mode={composer?.mode ?? 'now'} placeholder={composer?.placeholder} onClose={() => setComposer(null)} />
    </View>
  );
});

const styles = StyleSheet.create({
  starters: { paddingHorizontal: space.gutter, gap: 8, paddingTop: 10, paddingBottom: space[4] },
});
