import { useLocalSearchParams, type ErrorBoundaryProps } from 'expo-router';
import { ErrorScreen } from '@/components/layout/ErrorScreen';
import { ScreenColumn } from '@/components/layout/responsive';
import { MemberSettingsScreen } from '@/features/community/MemberSettings';
import { SpaceFlavor } from '@/theme/space';

/** A crash here shows Try again and a way home, not a blank screen. */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return <ErrorScreen error={error} retry={retry} where="community" />;
}

/** A community's « Settings » for its member (features/community/MemberSettings). */
export default function CommunitySettingsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <SpaceFlavor>
      <ScreenColumn>
        <MemberSettingsScreen id={id ?? ''} />
      </ScreenColumn>
    </SpaceFlavor>
  );
}
