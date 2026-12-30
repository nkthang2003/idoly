import {
  communityMembershipKey,
  followKey,
  walletKey,
} from '@/data/fixtures';
import type { ID } from '@/domain/types';
import { findFanIdForIdentity, type IdolyStore } from '@/store/idoly-store';

export const selectActiveIdentity = (state: IdolyStore) =>
  state.session.identities[state.session.activeIdentityId];

export const selectActiveFanId = (state: IdolyStore) =>
  findFanIdForIdentity(state.entities, state.session.activeIdentityId);

export const selectCreators = (state: IdolyStore) =>
  Object.values(state.entities.creators);

export const selectCategories = (state: IdolyStore) =>
  Object.values(state.entities.categories);

export const isFollowingCreator = (state: IdolyStore, creatorId: ID) => {
  const fanId = selectActiveFanId(state);
  return fanId ? Boolean(state.entities.follows[followKey(fanId, creatorId)]) : false;
};

export const selectActiveCommunityMembership = (
  state: IdolyStore,
  communityId: ID,
) => {
  const fanId = selectActiveFanId(state);
  if (!fanId) return undefined;
  const membership =
    state.entities.communityMemberships[communityMembershipKey(fanId, communityId)];
  return membership?.status === 'joined' ? membership : undefined;
};

export const selectWalletForCreator = (state: IdolyStore, creatorId: ID) => {
  const fanId = selectActiveFanId(state);
  return fanId ? state.entities.wallets[walletKey(fanId, creatorId)] : undefined;
};

export const selectPostsForCreator = (state: IdolyStore, creatorId: ID) =>
  Object.values(state.entities.posts).filter((post) => post.creatorId === creatorId);

export const selectPostsForCommunity = (state: IdolyStore, communityId: ID) =>
  Object.values(state.entities.posts).filter(
    (post) => post.communityId === communityId,
  );
