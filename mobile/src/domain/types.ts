export type ID = string;
export type ISODateTime = string;
export type Role = 'fan' | 'creator' | 'moderator';

export type ActionState = 'idle' | 'processing' | 'error';
export type CommunityActionState = 'idle' | 'joining' | 'leaving' | 'error';

export type AssetRef = {
  id: ID;
  uri?: string;
  figmaNodeId?: string;
  alt?: string;
};

export type Identity = {
  id: ID;
  role: Role;
  displayName: string;
  handle: string;
  avatar?: AssetRef;
};

export type FanProfile = {
  id: ID;
  identityId: ID;
  bio?: string;
};

export type Category = {
  id: ID;
  name: string;
};

export type CreatorProfile = {
  id: ID;
  ownerIdentityId: ID;
  displayName: string;
  handle: string;
  bio?: string;
  avatar?: AssetRef;
  cover?: AssetRef;
  categoryIds: ID[];
  communityId?: ID;
  membershipTierIds: ID[];
};

export type CreatorFollow = {
  fanId: ID;
  creatorId: ID;
  createdAt: ISODateTime;
};

export type Community = {
  id: ID;
  creatorId: ID;
  name: string;
  description?: string;
  cover?: AssetRef;
  memberCount?: number;
};

export type CommunityMembership = {
  id: ID;
  communityId: ID;
  fanId: ID;
  status: 'joined' | 'left';
  joinedAt?: ISODateTime;
  leftAt?: ISODateTime;
};

export type PointWallet = {
  fanId: ID;
  creatorId: ID;
  communityId?: ID;
  rankingPoints: number;
  redeemablePoints: number;
  updatedAt: ISODateTime;
};

export type PostKind =
  | 'regular'
  | 'poll'
  | 'announcement'
  | 'externalProduct'
  | 'experienceShare';

export type PostVisibility =
  | { kind: 'public' }
  | { kind: 'membersOnly' }
  | { kind: 'selectedTiers'; tierIds: ID[] }
  | { kind: 'scheduled'; publishAt: ISODateTime };

export type Post = {
  id: ID;
  authorIdentityId: ID;
  creatorId?: ID;
  communityId?: ID;
  kind: PostKind;
  text?: string;
  visibility: PostVisibility;
  createdAt: ISODateTime;
  likeCount: number;
  commentCount: number;
  repostCount: number;
};

export type IdolyEntities = {
  fans: Record<ID, FanProfile>;
  creators: Record<ID, CreatorProfile>;
  categories: Record<ID, Category>;
  follows: Record<string, CreatorFollow>;
  communities: Record<ID, Community>;
  communityMemberships: Record<string, CommunityMembership>;
  wallets: Record<string, PointWallet>;
  posts: Record<ID, Post>;
};
