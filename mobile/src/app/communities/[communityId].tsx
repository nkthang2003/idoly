import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CommunityHeader } from '@/components/community/community-header';
import { Screen } from '@/components/layout/screen';
import { TopBar } from '@/components/layout/top-bar';
import { ConfirmationModal } from '@/components/overlays/confirmation-modal';
import { PostPreview } from '@/components/social/post-preview';
import { DemoNotice } from '@/components/ui/demo-notice';
import { EmptyState } from '@/components/ui/empty-state';
import { InlineError } from '@/components/ui/inline-error';
import { StickyTabs } from '@/components/ui/sticky-tabs';
import { copy } from '@/content/vi';
import type { CommunityActionState } from '@/domain/types';
import {
  communityActionKey,
  useIdolyStore,
} from '@/store/idoly-store';
import {
  selectActiveCommunityMembership,
  selectActiveFanId,
  selectWalletForCreator,
} from '@/store/selectors';
import { spacing } from '@/theme/tokens';

const asCommunityState = (value: string | undefined): CommunityActionState =>
  value === 'joining' ||
  value === 'leaving' ||
  value === 'error'
    ? value
    : 'idle';

export default function CommunityScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ communityId?: string | string[] }>();
  const communityId = Array.isArray(params.communityId)
    ? params.communityId[0]
    : params.communityId;
  const [selectedTab, setSelectedTab] = useState('posts');

  const community = useIdolyStore((state) =>
    communityId ? state.entities.communities[communityId] : undefined,
  );
  const creator = useIdolyStore((state) =>
    community ? state.entities.creators[community.creatorId] : undefined,
  );
  const activeFanId = useIdolyStore(selectActiveFanId);
  const membership = useIdolyStore((state) =>
    communityId
      ? selectActiveCommunityMembership(state, communityId)
      : undefined,
  );
  const wallet = useIdolyStore((state) =>
    creator ? selectWalletForCreator(state, creator.id) : undefined,
  );
  const actionStates = useIdolyStore((state) => state.ui.actionStateByKey);
  const actionErrors = useIdolyStore((state) => state.ui.actionErrorByKey);
  const leaveConfirmationCommunityId = useIdolyStore(
    (state) => state.ui.leaveConfirmationCommunityId,
  );
  const postsById = useIdolyStore((state) => state.entities.posts);
  const identities = useIdolyStore((state) => state.session.identities);
  const joinCommunity = useIdolyStore((state) => state.joinCommunity);
  const requestLeave = useIdolyStore(
    (state) => state.requestLeaveCommunity,
  );
  const dismissLeave = useIdolyStore(
    (state) => state.dismissLeaveCommunity,
  );
  const confirmLeave = useIdolyStore(
    (state) => state.confirmLeaveCommunity,
  );

  const posts = useMemo(
    () =>
      Object.values(postsById).filter(
        (post) => post.communityId === communityId,
      ),
    [communityId, postsById],
  );

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/explore');
  };

  if (!community || !creator) {
    return (
      <Screen>
        <TopBar onBack={goBack} title={copy.community.productName} />
        <EmptyState title={copy.community.notFound} />
      </Screen>
    );
  }

  const key = communityActionKey(community.id);
  const actionState = asCommunityState(actionStates[key]);
  const error = actionErrors[key];
  const confirmationVisible =
    leaveConfirmationCommunityId === community.id;

  const selectTab = (tabId: string) => {
    if (tabId === 'ranking') {
      router.push({
        pathname: '/communities/[communityId]/ranking',
        params: { communityId: community.id },
      });
      return;
    }
    setSelectedTab(tabId);
  };

  return (
    <Screen testID="community-screen">
      <TopBar onBack={goBack} title={community.name} />
      <DemoNotice />
      <CommunityHeader
        actionState={actionState}
        community={community}
        creator={creator}
        fanActionsEnabled={Boolean(activeFanId)}
        joined={Boolean(membership)}
        onJoin={() => void joinCommunity(community.id)}
        onRequestLeave={() => requestLeave(community.id)}
        rankingPoints={wallet?.rankingPoints}
      />
      {error ? (
        <InlineError
          message={
            error === 'fanRequired'
              ? copy.states.fanRequired
              : copy.states.actionFailed
          }
          onRetry={
            error === 'mockFailure'
              ? membership
                ? () => void confirmLeave()
                : () => void joinCommunity(community.id)
              : undefined
          }
          retryLabel={error === 'mockFailure' ? copy.common.retry : undefined}
        />
      ) : null}
      <StickyTabs
        accessibilityLabel={copy.community.contentTabsLabel}
        onSelect={selectTab}
        selectedId={selectedTab}
        tabs={[
          { id: 'posts', label: copy.community.posts },
          { id: 'media', label: copy.community.media },
          { id: 'ranking', label: copy.community.ranking },
        ]}
      />
      {selectedTab === 'posts' ? (
        posts.length ? (
          <View style={styles.posts}>
            {posts.map((post) => (
              <PostPreview
                authorName={
                  identities[post.authorIdentityId]?.displayName ?? creator.displayName
                }
                key={post.id}
                post={post}
              />
            ))}
          </View>
        ) : (
          <EmptyState title={copy.creator.noPosts} />
        )
      ) : (
        <EmptyState title={copy.creator.noMedia} />
      )}
      <ConfirmationModal
        confirmLabel={copy.community.confirmLeave}
        consequence={copy.community.leaveConsequence}
        onConfirm={() => void confirmLeave()}
        onDismiss={dismissLeave}
        processing={actionState === 'leaving'}
        title={copy.community.leaveTitle}
        visible={confirmationVisible}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  posts: {
    gap: spacing.sm,
  },
});
