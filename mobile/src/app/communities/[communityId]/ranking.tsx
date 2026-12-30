import { useLocalSearchParams, useRouter } from 'expo-router';

import { Screen } from '@/components/layout/screen';
import { TopBar } from '@/components/layout/top-bar';
import { PointBalance } from '@/components/points/point-balance';
import { DemoNotice } from '@/components/ui/demo-notice';
import { EmptyState } from '@/components/ui/empty-state';
import { copy } from '@/content/vi';
import { useIdolyStore } from '@/store/idoly-store';
import { selectWalletForCreator } from '@/store/selectors';

export default function RankingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ communityId?: string | string[] }>();
  const communityId = Array.isArray(params.communityId)
    ? params.communityId[0]
    : params.communityId;
  const community = useIdolyStore((state) =>
    communityId ? state.entities.communities[communityId] : undefined,
  );
  const wallet = useIdolyStore((state) =>
    community ? selectWalletForCreator(state, community.creatorId) : undefined,
  );

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else if (communityId) {
      router.replace({
        pathname: '/communities/[communityId]',
        params: { communityId },
      });
    } else router.replace('/(tabs)/explore');
  };

  return (
    <Screen testID="ranking-screen">
      <TopBar onBack={goBack} title={copy.ranking.title} />
      <DemoNotice />
      {wallet ? (
        <PointBalance
          kind="ranking"
          label={copy.community.rankingPoints}
          value={wallet.rankingPoints}
        />
      ) : null}
      <EmptyState
        body={copy.ranking.contextPreserved}
        title={community?.name ?? copy.community.notFound}
      />
    </Screen>
  );
}
