import { useLocalSearchParams, useRouter } from 'expo-router';

import { Screen } from '@/components/layout/screen';
import { TopBar } from '@/components/layout/top-bar';
import { DemoNotice } from '@/components/ui/demo-notice';
import { EmptyState } from '@/components/ui/empty-state';
import { copy } from '@/content/vi';
import { useIdolyStore } from '@/store/idoly-store';

export default function CreatorDashboardScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ creatorId?: string | string[] }>();
  const creatorId = Array.isArray(params.creatorId)
    ? params.creatorId[0]
    : params.creatorId;
  const creator = useIdolyStore((state) =>
    creatorId ? state.entities.creators[creatorId] : undefined,
  );
  const activeIdentityId = useIdolyStore(
    (state) => state.session.activeIdentityId,
  );
  const isOwner = creator?.ownerIdentityId === activeIdentityId;

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/profile');
  };

  return (
    <Screen testID="creator-dashboard-screen">
      <TopBar onBack={goBack} title={copy.dashboard.title} />
      <DemoNotice />
      <EmptyState
        body={isOwner ? copy.dashboard.body : copy.states.notFound}
        title={isOwner && creator ? creator.displayName : copy.common.notAvailable}
      />
    </Screen>
  );
}
