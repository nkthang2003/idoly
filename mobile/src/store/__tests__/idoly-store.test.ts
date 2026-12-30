import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  communityMembershipKey,
  DEMO_FAN_ID,
  DEMO_OWNER_IDENTITY_ID,
  followKey,
} from '@/data/fixtures';
import {
  ACTION_DELAY_MS,
  communityActionKey,
  followActionKey,
  useIdolyStore,
} from '@/store/idoly-store';

describe('IDOLY local store', () => {
  beforeEach(async () => {
    jest.useFakeTimers();
    await AsyncStorage.clear();
    await useIdolyStore.getState().resetDemoData();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const completeAction = async (action: Promise<void>) => {
    jest.advanceTimersByTime(ACTION_DELAY_MS);
    await action;
  };

  it('normalizes follow state and exposes processing feedback', async () => {
    const creatorId = 'creator-may-chi';
    const key = followKey(DEMO_FAN_ID, creatorId);

    const action = useIdolyStore.getState().toggleFollow(creatorId);
    expect(
      useIdolyStore.getState().ui.actionStateByKey[followActionKey(creatorId)],
    ).toBe('processing');

    await completeAction(action);
    expect(useIdolyStore.getState().entities.follows[key]).toMatchObject({
      fanId: DEMO_FAN_ID,
      creatorId,
    });

    await completeAction(useIdolyStore.getState().toggleFollow(creatorId));
    expect(useIdolyStore.getState().entities.follows[key]).toBeUndefined();
  });

  it('rolls back a failed follow operation', async () => {
    const creatorId = 'creator-quang-duong';
    const key = followKey(DEMO_FAN_ID, creatorId);

    await completeAction(
      useIdolyStore.getState().toggleFollow(creatorId, { shouldFail: true }),
    );

    expect(useIdolyStore.getState().entities.follows[key]).toBeDefined();
    expect(
      useIdolyStore.getState().ui.actionStateByKey[followActionKey(creatorId)],
    ).toBe('error');
  });

  it('joins, dismisses leave, then confirms leave without changing point wallets', async () => {
    const communityId = 'community-may-chi';
    const membershipKey = communityMembershipKey(DEMO_FAN_ID, communityId);
    const walletBefore = {
      ...useIdolyStore.getState().entities.wallets[
        `${DEMO_FAN_ID}:creator-may-chi`
      ],
    };

    await completeAction(useIdolyStore.getState().joinCommunity(communityId));
    expect(
      useIdolyStore.getState().entities.communityMemberships[membershipKey].status,
    ).toBe('joined');
    expect(
      useIdolyStore.getState().ui.actionStateByKey[
        communityActionKey(communityId)
      ],
    ).toBe('idle');

    useIdolyStore.getState().requestLeaveCommunity(communityId);
    useIdolyStore.getState().dismissLeaveCommunity();
    expect(
      useIdolyStore.getState().entities.communityMemberships[membershipKey].status,
    ).toBe('joined');

    useIdolyStore.getState().requestLeaveCommunity(communityId);
    await completeAction(useIdolyStore.getState().confirmLeaveCommunity());
    expect(
      useIdolyStore.getState().entities.communityMemberships[membershipKey].status,
    ).toBe('left');
    expect(
      useIdolyStore.getState().entities.wallets[
        `${DEMO_FAN_ID}:creator-may-chi`
      ],
    ).toEqual(walletBefore);
  });

  it('derives the role from the selected identity and keeps domain state', () => {
    const existingFollowKey = followKey(DEMO_FAN_ID, 'creator-quang-duong');

    useIdolyStore.getState().switchIdentity(DEMO_OWNER_IDENTITY_ID);
    const state = useIdolyStore.getState();

    expect(state.session.identities[state.session.activeIdentityId].role).toBe(
      'creator',
    );
    expect(state.entities.follows[existingFollowKey]).toBeDefined();
  });
});
