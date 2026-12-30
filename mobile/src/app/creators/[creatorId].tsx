import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/layout/screen';
import { TopBar } from '@/components/layout/top-bar';
import { ProfileHeader } from '@/components/profile/profile-header';
import { PostPreview } from '@/components/social/post-preview';
import { DemoNotice } from '@/components/ui/demo-notice';
import { EmptyState } from '@/components/ui/empty-state';
import { InlineError } from '@/components/ui/inline-error';
import { StickyTabs } from '@/components/ui/sticky-tabs';
import { copy } from '@/content/vi';
import type { ActionState } from '@/domain/types';
import { followActionKey, useIdolyStore } from '@/store/idoly-store';
import { selectActiveFanId } from '@/store/selectors';
import { spacing } from '@/theme/tokens';

const asFollowState = (value: string | undefined): ActionState =>
  value === 'processing' || value === 'error' ? value : 'idle';

export default function CreatorProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ creatorId?: string | string[] }>();
  const creatorId = Array.isArray(params.creatorId)
    ? params.creatorId[0]
    : params.creatorId;
  const [selectedTab, setSelectedTab] = useState('posts');

  const creator = useIdolyStore((state) =>
    creatorId ? state.entities.creators[creatorId] : undefined,
  );
  const activeIdentityId = useIdolyStore(
    (state) => state.session.activeIdentityId,
  );
  const activeFanId = useIdolyStore(selectActiveFanId);
  const follows = useIdolyStore((state) => state.entities.follows);
  const actionStates = useIdolyStore((state) => state.ui.actionStateByKey);
  const actionErrors = useIdolyStore((state) => state.ui.actionErrorByKey);
  const postsById = useIdolyStore((state) => state.entities.posts);
  const identities = useIdolyStore((state) => state.session.identities);
  const toggleFollow = useIdolyStore((state) => state.toggleFollow);

  const posts = useMemo(
    () =>
      Object.values(postsById).filter((post) => post.creatorId === creatorId),
    [creatorId, postsById],
  );

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/explore');
  };

  if (!creator) {
    return (
      <Screen>
        <TopBar onBack={goBack} title={copy.creator.posts} />
        <EmptyState title={copy.creator.notFound} />
      </Screen>
    );
  }

  const key = followActionKey(creator.id);
  const following = activeFanId
    ? Boolean(follows[`${activeFanId}:${creator.id}`])
    : false;
  const error = actionErrors[key];
  const isOwner = activeIdentityId === creator.ownerIdentityId;

  return (
    <Screen testID="creator-profile-screen">
      <TopBar onBack={goBack} title={creator.displayName} />
      <DemoNotice />
      <ProfileHeader
        creator={creator}
        followDisabled={!activeFanId}
        followDisabledReason={!activeFanId ? copy.states.fanRequired : undefined}
        following={following}
        followState={asFollowState(actionStates[key])}
        isOwner={isOwner}
        onOpenCommunity={() => {
          if (!creator.communityId) return;
          router.push({
            pathname: '/communities/[communityId]',
            params: { communityId: creator.communityId },
          });
        }}
        onOpenDashboard={() =>
          router.push({
            pathname: '/creator-dashboard',
            params: { creatorId: creator.id },
          })
        }
        onOpenMembership={() => undefined}
        onToggleFollow={() => void toggleFollow(creator.id)}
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
              ? () => void toggleFollow(creator.id)
              : undefined
          }
          retryLabel={error === 'mockFailure' ? copy.common.retry : undefined}
        />
      ) : null}
      <StickyTabs
        accessibilityLabel={copy.creator.contentTabsLabel}
        onSelect={setSelectedTab}
        selectedId={selectedTab}
        tabs={[
          { id: 'posts', label: copy.creator.posts },
          { id: 'media', label: copy.creator.media },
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
    </Screen>
  );
}

const styles = StyleSheet.create({
  posts: {
    gap: spacing.sm,
  },
});
