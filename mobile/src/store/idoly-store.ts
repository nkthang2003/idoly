import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  communityMembershipKey,
  createFixtureEntities,
  DEMO_FAN_IDENTITY_ID,
  fixtureIdentities,
  followKey,
  selectableIdentityIds,
} from '@/data/fixtures';
import type {
  ActionState,
  CommunityActionState,
  ID,
  Identity,
  IdolyEntities,
} from '@/domain/types';

export const ACTION_DELAY_MS = 280;
export const IDOLY_STORAGE_KEY = 'idoly-prototype-v1';

export const followActionKey = (creatorId: ID) => `follow:${creatorId}`;
export const communityActionKey = (communityId: ID) => `community:${communityId}`;

type ActionError = 'fanRequired' | 'mockFailure';

type SessionState = {
  identities: Record<ID, Identity>;
  selectableIdentityIds: ID[];
  activeIdentityId: ID;
};

type UiState = {
  exploreQuery: string;
  selectedCategoryId?: ID;
  actionStateByKey: Record<string, ActionState | CommunityActionState>;
  actionErrorByKey: Record<string, ActionError>;
  leaveConfirmationCommunityId?: ID;
};

type MockActionOptions = {
  shouldFail?: boolean;
};

export type IdolyStore = {
  session: SessionState;
  entities: IdolyEntities;
  ui: UiState;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  setExploreQuery: (query: string) => void;
  toggleCategory: (categoryId?: ID) => void;
  clearExploreFilters: () => void;
  switchIdentity: (identityId: ID) => void;
  toggleFollow: (creatorId: ID, options?: MockActionOptions) => Promise<void>;
  joinCommunity: (communityId: ID, options?: MockActionOptions) => Promise<void>;
  requestLeaveCommunity: (communityId: ID) => void;
  dismissLeaveCommunity: () => void;
  confirmLeaveCommunity: (options?: MockActionOptions) => Promise<void>;
  resetDemoData: () => Promise<void>;
};

type PersistedSlice = {
  session: Pick<SessionState, 'activeIdentityId'>;
  entities: Pick<IdolyEntities, 'follows' | 'communityMemberships'>;
};

const createInitialSession = (): SessionState => ({
  identities: { ...fixtureIdentities },
  selectableIdentityIds: [...selectableIdentityIds],
  activeIdentityId: DEMO_FAN_IDENTITY_ID,
});

const createInitialUi = (): UiState => ({
  exploreQuery: '',
  selectedCategoryId: undefined,
  actionStateByKey: {},
  actionErrorByKey: {},
  leaveConfirmationCommunityId: undefined,
});

const createPersistedDefaults = (): PersistedSlice => {
  const entities = createFixtureEntities();
  return {
    session: { activeIdentityId: DEMO_FAN_IDENTITY_ID },
    entities: {
      follows: entities.follows,
      communityMemberships: entities.communityMemberships,
    },
  };
};

const delay = () => new Promise((resolve) => setTimeout(resolve, ACTION_DELAY_MS));

export const findFanIdForIdentity = (
  entities: IdolyEntities,
  identityId: ID,
): ID | undefined =>
  Object.values(entities.fans).find((fan) => fan.identityId === identityId)?.id;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const useIdolyStore = create<IdolyStore>()(
  persist<IdolyStore, [], [], PersistedSlice>(
    (set, get) => ({
      session: createInitialSession(),
      entities: createFixtureEntities(),
      ui: createInitialUi(),
      hasHydrated: false,

      setHasHydrated: (hasHydrated) => set({ hasHydrated }),

      setExploreQuery: (exploreQuery) =>
        set((state) => ({ ui: { ...state.ui, exploreQuery } })),

      toggleCategory: (categoryId) =>
        set((state) => ({
          ui: {
            ...state.ui,
            selectedCategoryId:
              state.ui.selectedCategoryId === categoryId ? undefined : categoryId,
          },
        })),

      clearExploreFilters: () =>
        set((state) => ({
          ui: { ...state.ui, exploreQuery: '', selectedCategoryId: undefined },
        })),

      switchIdentity: (identityId) =>
        set((state) => {
          if (!state.session.selectableIdentityIds.includes(identityId)) {
            return state;
          }
          return {
            session: { ...state.session, activeIdentityId: identityId },
          };
        }),

      toggleFollow: async (creatorId, options) => {
        const key = followActionKey(creatorId);
        const before = get();
        if (before.ui.actionStateByKey[key] === 'processing') return;

        const fanId = findFanIdForIdentity(
          before.entities,
          before.session.activeIdentityId,
        );
        if (!fanId) {
          set((state) => ({
            ui: {
              ...state.ui,
              actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'error' },
              actionErrorByKey: { ...state.ui.actionErrorByKey, [key]: 'fanRequired' },
            },
          }));
          return;
        }

        set((state) => ({
          ui: {
            ...state.ui,
            actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'processing' },
            actionErrorByKey: { ...state.ui.actionErrorByKey, [key]: undefined },
          } as UiState,
        }));
        await delay();

        if (options?.shouldFail) {
          set((state) => ({
            ui: {
              ...state.ui,
              actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'error' },
              actionErrorByKey: { ...state.ui.actionErrorByKey, [key]: 'mockFailure' },
            },
          }));
          return;
        }

        set((state) => {
          const relationshipKey = followKey(fanId, creatorId);
          const follows = { ...state.entities.follows };
          if (follows[relationshipKey]) {
            delete follows[relationshipKey];
          } else {
            follows[relationshipKey] = {
              fanId,
              creatorId,
              createdAt: new Date().toISOString(),
            };
          }
          const actionErrorByKey = { ...state.ui.actionErrorByKey };
          delete actionErrorByKey[key];
          return {
            entities: { ...state.entities, follows },
            ui: {
              ...state.ui,
              actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'idle' },
              actionErrorByKey,
            },
          };
        });
      },

      joinCommunity: async (communityId, options) => {
        const key = communityActionKey(communityId);
        const before = get();
        if (before.ui.actionStateByKey[key] === 'joining') return;

        const fanId = findFanIdForIdentity(
          before.entities,
          before.session.activeIdentityId,
        );
        if (!fanId) {
          set((state) => ({
            ui: {
              ...state.ui,
              actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'error' },
              actionErrorByKey: { ...state.ui.actionErrorByKey, [key]: 'fanRequired' },
            },
          }));
          return;
        }

        set((state) => ({
          ui: {
            ...state.ui,
            actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'joining' },
          },
        }));
        await delay();

        if (options?.shouldFail) {
          set((state) => ({
            ui: {
              ...state.ui,
              actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'error' },
              actionErrorByKey: { ...state.ui.actionErrorByKey, [key]: 'mockFailure' },
            },
          }));
          return;
        }

        set((state) => {
          const membershipKey = communityMembershipKey(fanId, communityId);
          const actionErrorByKey = { ...state.ui.actionErrorByKey };
          delete actionErrorByKey[key];
          return {
            entities: {
              ...state.entities,
              communityMemberships: {
                ...state.entities.communityMemberships,
                [membershipKey]: {
                  id: `membership-${fanId}-${communityId}`,
                  fanId,
                  communityId,
                  status: 'joined',
                  joinedAt: new Date().toISOString(),
                },
              },
            },
            ui: {
              ...state.ui,
              actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'idle' },
              actionErrorByKey,
            },
          };
        });
      },

      requestLeaveCommunity: (communityId) =>
        set((state) => ({
          ui: { ...state.ui, leaveConfirmationCommunityId: communityId },
        })),

      dismissLeaveCommunity: () =>
        set((state) => ({
          ui: { ...state.ui, leaveConfirmationCommunityId: undefined },
        })),

      confirmLeaveCommunity: async (options) => {
        const before = get();
        const communityId = before.ui.leaveConfirmationCommunityId;
        if (!communityId) return;
        const key = communityActionKey(communityId);
        if (before.ui.actionStateByKey[key] === 'leaving') return;

        const fanId = findFanIdForIdentity(
          before.entities,
          before.session.activeIdentityId,
        );
        if (!fanId) return;

        set((state) => ({
          ui: {
            ...state.ui,
            actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'leaving' },
          },
        }));
        await delay();

        if (options?.shouldFail) {
          set((state) => ({
            ui: {
              ...state.ui,
              actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'error' },
              actionErrorByKey: { ...state.ui.actionErrorByKey, [key]: 'mockFailure' },
            },
          }));
          return;
        }

        set((state) => {
          const membershipKey = communityMembershipKey(fanId, communityId);
          const membership = state.entities.communityMemberships[membershipKey];
          const actionErrorByKey = { ...state.ui.actionErrorByKey };
          delete actionErrorByKey[key];
          return {
            entities: {
              ...state.entities,
              communityMemberships: membership
                ? {
                    ...state.entities.communityMemberships,
                    [membershipKey]: {
                      ...membership,
                      status: 'left',
                      leftAt: new Date().toISOString(),
                    },
                  }
                : state.entities.communityMemberships,
            },
            ui: {
              ...state.ui,
              actionStateByKey: { ...state.ui.actionStateByKey, [key]: 'idle' },
              actionErrorByKey,
              leaveConfirmationCommunityId: undefined,
            },
          };
        });
      },

      resetDemoData: async () => {
        await AsyncStorage.removeItem(IDOLY_STORAGE_KEY);
        set({
          session: createInitialSession(),
          entities: createFixtureEntities(),
          ui: createInitialUi(),
          hasHydrated: true,
        });
      },
    }),
    {
      name: IDOLY_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        session: { activeIdentityId: state.session.activeIdentityId },
        entities: {
          follows: state.entities.follows,
          communityMemberships: state.entities.communityMemberships,
        },
      }),
      migrate: () => createPersistedDefaults(),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<PersistedSlice>;
        const candidateIdentityId = persisted.session?.activeIdentityId;
        const activeIdentityId =
          candidateIdentityId && selectableIdentityIds.includes(candidateIdentityId)
            ? candidateIdentityId
            : currentState.session.activeIdentityId;
        const follows = isRecord(persisted.entities?.follows)
          ? (persisted.entities?.follows as IdolyEntities['follows'])
          : currentState.entities.follows;
        const communityMemberships = isRecord(
          persisted.entities?.communityMemberships,
        )
          ? (persisted.entities
              ?.communityMemberships as IdolyEntities['communityMemberships'])
          : currentState.entities.communityMemberships;

        return {
          ...currentState,
          session: { ...currentState.session, activeIdentityId },
          entities: {
            ...currentState.entities,
            follows,
            communityMemberships,
          },
        };
      },
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
