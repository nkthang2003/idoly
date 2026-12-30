# 08. Data and State

## Mục đích và trạng thái

Tám DOCX không có API/database schema. Model dưới đây là `PROPOSED` để mock/local implementation nhất quán; các field group được ghi source-backed khi có.

## Foundational types

```ts
type ID = string
type ISODateTime = string
type Role = "fan" | "creator" | "moderator"
type SaveState = "clean" | "dirty" | "saving" | "saved" | "error"
type ActionState = "idle" | "processing" | "error"

type AssetRef = { id: ID; uri?: string; figmaNodeId?: string; alt?: string }
type MediaRef = AssetRef & { kind: "image" | "video"; width?: number; height?: number }
type MoneyDisplay = { displayText: string; amountMinor?: number; currency?: string }
```

ID ổn định; dates ISO 8601; không secret, payment token hoặc PII thật.

## Identity và ownership

```ts
type Identity = {
  id: ID
  role: Role
  displayName: string
  handle: string
  avatar?: AssetRef
}

type FanProfile = {
  id: ID
  identityId: ID
  bio?: string
  cover?: AssetRef
  showcasePreferences: FanShowcasePreferences
}

type FanShowcasePreferences = {
  selectedCommunityIds: ID[]
  selectedRankingEntryIds: ID[]
  selectedAchievementIds: ID[]
  selectedFrameId?: ID
  selectedTitleId?: ID
  showSpending: false // source privacy default; changing this requires a decision
}

type CreatorProfile = {
  id: ID
  ownerIdentityId: ID // canonical ownership relation
  displayName: string
  handle: string
  bio?: string
  avatar?: AssetRef
  cover?: AssetRef
  categoryIds: ID[]
  communityId?: ID
  membershipTierIds: ID[] // 0..5
}

type Category = { id: ID; name: string }
type CreatorFollow = { fanId: ID; creatorId: ID; createdAt: ISODateTime }
```

**Invariants**

- `activeRole = identities[activeIdentityId].role`; không persist duplicate `activeRole`.
- Ownership chỉ lưu ở `CreatorProfile.ownerIdentityId`; inverse được derive.
- Một Creator owner identity phải tồn tại và có role Creator.

## Community

```ts
type Community = {
  id: ID
  creatorId: ID
  name: string
  description?: string
  cover?: AssetRef
  memberCount?: number
}

type CommunityMembership = {
  id: ID
  communityId: ID
  fanId: ID
  status: "joined" | "left"
  joinedAt?: ISODateTime
  leftAt?: ISODateTime
}
```

- Không có active joined entity => viewer state `visitor`.
- `joining/leaving/error` là transient UI action, không durable status.

## Social

```ts
type PostKind = "regular" | "poll" | "announcement" | "externalProduct" | "experienceShare"

type PostVisibility =
  | { kind: "public" }
  | { kind: "membersOnly" }
  | { kind: "selectedTiers"; tierIds: ID[] }
  | { kind: "scheduled"; publishAt: ISODateTime }

type PollOption = { id: ID; label: string; voteCount: number }
type Poll = { options: PollOption[]; selectedOptionId?: ID; closesAt?: ISODateTime }

type Post = {
  id: ID
  authorIdentityId: ID
  creatorId?: ID
  communityId?: ID
  kind: PostKind
  text?: string
  media: MediaRef[]
  poll?: Poll
  visibility: PostVisibility
  createdAt: ISODateTime
  likeCount: number
  commentCount: number
  repostCount: number
  shareCount?: number
  externalUrl?: string
}

type PostInteraction = {
  postId: ID
  fanId: ID
  liked: boolean
  reposted: boolean
  saved: boolean
}

type Comment = {
  id: ID
  postId: ID
  authorIdentityId: ID
  text: string
  createdAt: ISODateTime
}

type Repost = {
  id: ID
  postId: ID
  fanId: ID
  createdAt: ISODateTime
}
```

Share dùng platform share adapter của React Native/Expo theo DEC-005; local `shareCount` chỉ dùng nếu fixture cần.

## Points, ranking và achievements

```ts
type PointWallet = {
  fanId: ID
  creatorId: ID
  communityId?: ID
  rankingPoints: number
  redeemablePoints: number
  updatedAt: ISODateTime
}

type RankingFilterId = "overall" | "topSpenders" | "mostActive"

type RankingEntry = {
  id: ID
  communityId: ID
  fanId: ID
  filter: RankingFilterId
  position?: number
  rankingPoints: number
  achievementIds: ID[]
}

type Achievement = {
  id: ID
  communityId: ID
  name: string
  description: string
  icon?: AssetRef
  threshold?: number // fixture only; formula TBD
}
```

**Invariants**

- Không field `points` chung.
- Overall source direction: eligible spending có trọng số đáng kể; exact weights/tie-break/threshold chờ DEC-006.
- Entries là precomputed fixtures; không calculation engine.
- Rank/achievement không cấp Membership access.

## Creator Page/Content settings

```ts
type CreatorPageSettings = {
  creatorId: ID
  sections: string[]
  colorConfig?: Record<string, string>
  decorationConfig?: Record<string, unknown>
  identityConfig?: Record<string, unknown>
  navigationConfig?: Record<string, unknown>
  visibilityConfig?: Record<string, unknown>
  contentCollectionIds: ID[]
}
```

Field groups là source-backed; exact nested fields/control/validation là `TBD` trong DEC-013.

## Membership

```ts
type MembershipTier = {
  id: ID
  creatorId: ID
  name: string
  description?: string
  price: MoneyDisplay // display slot source-backed; final values TBD
  benefits: string[]
  order: number
}

type SubscriptionStatus = "active" | "cancellationScheduled" | "cancelled"
type MembershipOperation = "idle" | "joining" | "changing" | "cancelling" | "error"

type Subscription = {
  id: ID
  fanId: ID
  creatorId: ID
  tierId: ID
  status: SubscriptionStatus
  startedAt: ISODateTime
  currentPeriodEnd?: ISODateTime
  accessEndsAt?: ISODateTime
}

type MembershipCancellationPolicy = "immediate" | "endOfPeriod"
```

- 0..5 tiers/Creator.
- Confirmation-open là UI state, không SubscriptionStatus.
- `accessEndsAt` phụ thuộc DEC-001; cadence/change semantics phụ thuộc DEC-015.

## Reward và redemption

```ts
type RewardType = "digital" | "physical" | "merchandise" | "creatorProduct" | "other"

type Reward = {
  id: ID
  creatorId: ID // P1: Creator owns catalog
  communityId?: ID // exact context semantics blocked DEC-016
  name: string
  description: string
  type: RewardType
  image?: AssetRef
  pointCost: number
  availability: "available" | "unavailable" | "redeemed"
}

type RewardSelection =
  | { mode: "single"; rewardId?: ID }
  | { mode: "multi"; rewardIds: ID[] }

type Redemption = {
  id: ID
  fanId: ID
  creatorId: ID
  communityId?: ID
  rewardIds: ID[] // one or many according to accepted DEC-002 mode
  totalPointCost: number
  status: "confirmed" | "cancelled" | "failed"
  createdAt: ISODateTime
}

type RewardCatalogContext = { creatorId: ID; communityId?: ID }
```

- Active selection mode blocked DEC-002.
- Route/context key blocked DEC-016; `creatorId` luôn có vì Creator sở hữu catalog.
- Confirm local reducer atomic/idempotent; không shipping/payment fields.

## Notifications và content controls

```ts
type NotificationCategory = "account" | "transaction" | "reward" | "creator" | "community" | "other"

type Notification = {
  id: ID
  recipientIdentityId: ID
  category: NotificationCategory
  title: string
  body?: string
  readAt?: ISODateTime
  createdAt: ISODateTime
  target?: { route: string; params: Record<string, ID> }
}

type NotificationPreferences = {
  identityId: ID
  creatorNotificationsEnabled: boolean
  communityNotificationsEnabled: boolean
  // account/transaction/reward are essential and cannot be disabled in this prototype
}

type ContentControlPreferences = {
  fanId: ID
  hiddenPostIds: ID[]
  blockedCreatorIds: ID[]
  blockedKeywords: string[]
}

type ModerationRole = {
  id: ID
  communityId: ID
  identityId: ID
  permissions: string[] // blocked DEC-008
}

type ModerationAction = {
  id: ID
  communityId: ID
  actorIdentityId: ID
  targetType: "post" | "comment" | "identity"
  targetId: ID
  action: string // blocked DEC-008
  createdAt: ISODateTime
}
```

## Local store shape

```ts
type IdolyStore = {
  session: {
    identities: Record<ID, Identity>
    activeIdentityId: ID
  }
  entities: {
    fans: Record<ID, FanProfile>
    creators: Record<ID, CreatorProfile>
    categories: Record<ID, Category>
    follows: Record<string, CreatorFollow> // `${fanId}:${creatorId}`
    communities: Record<ID, Community>
    communityMemberships: Record<string, CommunityMembership> // `${fanId}:${communityId}`
    posts: Record<ID, Post>
    postInteractions: Record<string, PostInteraction> // `${fanId}:${postId}`
    comments: Record<ID, Comment>
    reposts: Record<ID, Repost>
    pageSettings: Record<ID, CreatorPageSettings>
    tiers: Record<ID, MembershipTier>
    subscriptions: Record<ID, Subscription>
    wallets: Record<string, PointWallet> // context key resolved with DEC-016
    rankings: Record<ID, RankingEntry>
    achievements: Record<ID, Achievement>
    rewards: Record<ID, Reward>
    redemptions: Record<ID, Redemption>
    notifications: Record<ID, Notification>
  }
  preferences: {
    notificationsByIdentity: Record<ID, NotificationPreferences>
    contentControlsByFan: Record<ID, ContentControlPreferences>
  }
  ui: {
    feedTab: string
    exploreQuery: string
    selectedCategoryId?: ID
    rankingFilterByCommunity: Record<ID, RankingFilterId>
    rewardSelectionByContext: Record<string, RewardSelection>
    actionStateByKey: Record<string, ActionState | MembershipOperation>
    cancellationConfirmationSubscriptionId?: ID
    saveStateByForm: Record<string, SaveState>
  }
}
```

## State machines

### Follow

```text
notFollowing --FOLLOW--> processing --SUCCESS--> following
following --UNFOLLOW--> processing --SUCCESS--> notFollowing
processing --FAIL--> previousState + error
```

### Community

```text
visitor --JOIN--> joining --SUCCESS--> joined
joined --REQUEST_LEAVE--> confirmationOpen
confirmationOpen --DISMISS--> joined
confirmationOpen --CONFIRM--> leaving --SUCCESS--> visitor
joining/leaving --FAIL--> previousDomainState + error
```

### Membership

```text
absent + joining --SUCCESS--> active
active + changing --SUCCESS--> active(newTier)
active --REQUEST_CANCEL--> active + confirmationOpen
confirmationOpen --DISMISS--> active
confirmationOpen --CONFIRM--> active + cancelling
cancelling --SUCCESS--> cancelled | cancellationScheduled  # DEC-001
```

### Reward

```text
available ↔ selected                         # selection concern
idle --CONFIRM--> processing --SUCCESS--> success
processing --FAIL--> error; selection retained
```

### Form

```text
clean --EDIT--> dirty --SAVE--> saving
saving --SUCCESS--> saved --EDIT--> dirty
saving --FAIL--> error --RETRY--> saving
```

## Derived selectors

- `activeIdentity(store)` và `activeRole = activeIdentity.role`.
- `isCreatorOwner(activeIdentityId, creatorId)` từ `CreatorProfile.ownerIdentityId`.
- `followFor(fanId, creatorId)`.
- `activeCommunityMembership(fanId, communityId)`.
- `walletFor(fanId, rewardCatalogContext)`; exact key theo DEC-016.
- `canAccessPost(post, subscription)`; không dùng rank/achievement.
- `canRedeem(reward, wallet)` và `balanceAfter >= 0`.
- `currentRankingEntry(fanId, communityId, filter)`.
- `publicShowcase(fanProfile)` chỉ trả selected items.

## Fixtures

- Ít nhất 2 Creators/Communities, 1 Fan identity, 1 Creator owner identity.
- Bao phủ follow states, visitor/joined, public/locked posts, all social actions, ranked/unranked, active/no subscription, enough/insufficient points, single/multi reward fixtures chưa active mode.
- Có public viewer fixture để kiểm privacy/showcase.
- Handle/số điểm/ngày trong DOCX chỉ là seed nếu ghi rõ; không thành business constant.

## Persistence

DEC-005 chốt AsyncStorage schema v1. Prototype persist `activeIdentityId`, follow và Community membership; merge lên fixtures chuẩn, có reset demo data, không lưu dữ liệu thật/secret và fallback về fixture khi migration thất bại. Dirty form vẫn không persist trước DEC-010.
