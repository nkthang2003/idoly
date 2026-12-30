import type {
  CommunityMembership,
  CreatorFollow,
  ID,
  Identity,
  IdolyEntities,
} from '@/domain/types';

export const DEMO_FAN_ID = 'fan-bao-an';
export const DEMO_FAN_IDENTITY_ID = 'identity-bao-an';
export const DEMO_OWNER_IDENTITY_ID = 'identity-may-chi';

export const followKey = (fanId: ID, creatorId: ID) => `${fanId}:${creatorId}`;
export const communityMembershipKey = (fanId: ID, communityId: ID) =>
  `${fanId}:${communityId}`;
export const walletKey = (fanId: ID, creatorId: ID) => `${fanId}:${creatorId}`;

const initialFollows: Record<string, CreatorFollow> = {
  [followKey(DEMO_FAN_ID, 'creator-quang-duong')]: {
    fanId: DEMO_FAN_ID,
    creatorId: 'creator-quang-duong',
    createdAt: '2026-12-01T08:00:00.000Z',
  },
};

const initialCommunityMemberships: Record<string, CommunityMembership> = {
  [communityMembershipKey(DEMO_FAN_ID, 'community-quang-duong')]: {
    id: 'membership-bao-an-quang-duong',
    communityId: 'community-quang-duong',
    fanId: DEMO_FAN_ID,
    status: 'joined',
    joinedAt: '2026-12-02T08:00:00.000Z',
  },
};

export const fixtureIdentities: Record<ID, Identity> = {
  [DEMO_FAN_IDENTITY_ID]: {
    id: DEMO_FAN_IDENTITY_ID,
    role: 'fan',
    displayName: 'Bảo An',
    handle: '@baoan.demo',
  },
  [DEMO_OWNER_IDENTITY_ID]: {
    id: DEMO_OWNER_IDENTITY_ID,
    role: 'creator',
    displayName: 'Mây Chi',
    handle: '@maychi.demo',
  },
  'identity-quang-duong': {
    id: 'identity-quang-duong',
    role: 'creator',
    displayName: 'Quang Dương',
    handle: '@quangduong.demo',
  },
  'identity-thao-nhi': {
    id: 'identity-thao-nhi',
    role: 'creator',
    displayName: 'Thảo Nhi',
    handle: '@thaonhi.demo',
  },
};

export const selectableIdentityIds = [DEMO_FAN_IDENTITY_ID, DEMO_OWNER_IDENTITY_ID];

export const createFixtureEntities = (): IdolyEntities => ({
  fans: {
    [DEMO_FAN_ID]: {
      id: DEMO_FAN_ID,
      identityId: DEMO_FAN_IDENTITY_ID,
      bio: 'Tài khoản Fan dùng cho dữ liệu mô phỏng.',
    },
  },
  categories: {
    'category-music': { id: 'category-music', name: 'Âm nhạc' },
    'category-gaming': { id: 'category-gaming', name: 'Trò chơi' },
    'category-art': { id: 'category-art', name: 'Nghệ thuật' },
    'category-lifestyle': { id: 'category-lifestyle', name: 'Phong cách sống' },
  },
  creators: {
    'creator-may-chi': {
      id: 'creator-may-chi',
      ownerIdentityId: DEMO_OWNER_IDENTITY_ID,
      displayName: 'Mây Chi',
      handle: '@maychi.demo',
      bio: 'Creator âm nhạc chia sẻ những bản thu và câu chuyện hậu trường.',
      categoryIds: ['category-music', 'category-lifestyle'],
      communityId: 'community-may-chi',
      membershipTierIds: [],
    },
    'creator-quang-duong': {
      id: 'creator-quang-duong',
      ownerIdentityId: 'identity-quang-duong',
      displayName: 'Quang Dương',
      handle: '@quangduong.demo',
      bio: 'Creator nội dung trò chơi và những buổi giao lưu cùng Community.',
      categoryIds: ['category-gaming'],
      communityId: 'community-quang-duong',
      membershipTierIds: [],
    },
    'creator-thao-nhi': {
      id: 'creator-thao-nhi',
      ownerIdentityId: 'identity-thao-nhi',
      displayName: 'Thảo Nhi',
      handle: '@thaonhi.demo',
      bio: 'Creator minh họa và nhật ký sáng tạo.',
      categoryIds: ['category-art'],
      membershipTierIds: [],
    },
  },
  follows: { ...initialFollows },
  communities: {
    'community-may-chi': {
      id: 'community-may-chi',
      creatorId: 'creator-may-chi',
      name: 'Mây Chi Community',
      description: 'Không gian demo để Fan theo dõi cập nhật và cùng trò chuyện.',
      memberCount: 2840,
    },
    'community-quang-duong': {
      id: 'community-quang-duong',
      creatorId: 'creator-quang-duong',
      name: 'Quang Dương Community',
      description: 'Community demo dành cho các buổi chơi và chia sẻ kinh nghiệm.',
      memberCount: 1960,
    },
  },
  communityMemberships: { ...initialCommunityMemberships },
  wallets: {
    [walletKey(DEMO_FAN_ID, 'creator-may-chi')]: {
      fanId: DEMO_FAN_ID,
      creatorId: 'creator-may-chi',
      communityId: 'community-may-chi',
      rankingPoints: 1280,
      redeemablePoints: 240,
      updatedAt: '2026-12-10T08:00:00.000Z',
    },
    [walletKey(DEMO_FAN_ID, 'creator-quang-duong')]: {
      fanId: DEMO_FAN_ID,
      creatorId: 'creator-quang-duong',
      communityId: 'community-quang-duong',
      rankingPoints: 860,
      redeemablePoints: 515,
      updatedAt: '2026-12-10T08:00:00.000Z',
    },
  },
  posts: {
    'post-may-chi-public': {
      id: 'post-may-chi-public',
      authorIdentityId: DEMO_OWNER_IDENTITY_ID,
      creatorId: 'creator-may-chi',
      communityId: 'community-may-chi',
      kind: 'regular',
      text: 'Bản cập nhật mô phỏng: hôm nay mình đang chuẩn bị một bản thu mới.',
      visibility: { kind: 'public' },
      createdAt: '2026-12-08T08:00:00.000Z',
      likeCount: 124,
      commentCount: 18,
      repostCount: 7,
    },
    'post-may-chi-members': {
      id: 'post-may-chi-members',
      authorIdentityId: DEMO_OWNER_IDENTITY_ID,
      creatorId: 'creator-may-chi',
      communityId: 'community-may-chi',
      kind: 'regular',
      text: 'Nội dung riêng tư trong fixture không được xuất hiện khi người xem chưa có quyền.',
      visibility: { kind: 'membersOnly' },
      createdAt: '2026-12-08T09:00:00.000Z',
      likeCount: 42,
      commentCount: 6,
      repostCount: 1,
    },
    'post-quang-duong-public': {
      id: 'post-quang-duong-public',
      authorIdentityId: 'identity-quang-duong',
      creatorId: 'creator-quang-duong',
      communityId: 'community-quang-duong',
      kind: 'announcement',
      text: 'Thông báo mô phỏng: lịch giao lưu Community sẽ được cập nhật tại đây.',
      visibility: { kind: 'public' },
      createdAt: '2026-12-09T08:00:00.000Z',
      likeCount: 98,
      commentCount: 12,
      repostCount: 4,
    },
  },
});
