# 06. Component Contracts

## Mục đích

Định nghĩa pseudotype framework-neutral cho component, variants, states và events. Tên prop có thể đổi theo convention của stack; semantics phải giữ.

## Foundational types

```ts
type ID = string
type ISODateTime = string
type Role = "fan" | "creator" | "moderator"
type RouteKey =
  | "home" | "explore" | "fanProfile" | "creatorProfile"
  | "community" | "ranking" | "membership" | "pointStore"
  | "notifications" | "accountSwitcher" | "creatorDashboard"

type AssetRef = {
  id: ID
  uri?: string
  figmaNodeId?: string
  alt?: string
}

type MediaRef = AssetRef & {
  kind: "image" | "video"
  width?: number
  height?: number
}

type MoneyDisplay = {
  displayText: string
  amountMinor?: number
  currency?: string
}

type ActionState = "idle" | "processing" | "error"
type SaveState = "clean" | "dirty" | "saving" | "saved" | "error"

type IdentitySummary = Pick<Identity, "id" | "role" | "displayName" | "handle" | "avatar">
type CreatorSummary = Pick<CreatorProfile, "id" | "displayName" | "handle" | "avatar">
type FanSummary = Pick<FanProfile, "id"> & { displayName: string; handle: string; avatar?: AssetRef }
type CommunitySummary = Pick<Community, "id" | "creatorId" | "name" | "cover" | "memberCount">
type AchievementSummary = Pick<Achievement, "id" | "communityId" | "name" | "icon">

type ActionConfig = {
  id: string
  labelKey: string
  disabled?: boolean
  onPress(): void
}

type ShowcaseItem = {
  id: ID
  kind: "community" | "rank" | "achievement" | "frame" | "title"
  label: string
  communityId?: ID
}
```

Entity types được định nghĩa ở [08-data-and-state.md](./08-data-and-state.md).

## Contract rules dùng chung

- Tất cả control: accessible name/role/state và touch target ≥44×44.
- Async-like mock action có `ActionState`; ignore duplicate event khi `processing`.
- Error/selected/disabled không chỉ dùng màu.
- Literal copy dùng localization key tiếng Việt theo DEC-004; không hard-code rải rác.

## Shell và navigation

### `AppShell`

```ts
type AppShellProps = {
  activeIdentity: IdentitySummary
  activeRoute: RouteKey
  topBar?: TopBarConfig
  bottomNavigation?: NavigationItem[]
  content: unknown // framework-specific render node
}

type TopBarConfig = {
  titleKey?: string
  showBack?: boolean
  actions?: ActionConfig[]
}
```

- Mobile target do user xác nhận.
- Single column/16px padding/56px bottom tab là `PROPOSED-SOURCE` D2.1; visual completion chờ Figma.
- Desktop reference: Nav 375px, Content 552px, Right Rail 513px tại 1440×900.

### `BottomTabBar`

```ts
type NavigationItem = {
  id: "home" | "explore" | "notifications" | "profile"
  labelKey: string
  icon: AssetRef
  route: RouteKey
  badgeCount?: number
}
```

D2.1/D2.3 và DEC-007 chốt thứ tự Trang chủ → Khám phá → Thông báo → Hồ sơ. Icons, role indicator và visual approval còn chờ Figma.

### `StickyTabBar`

```ts
type StickyTabBarProps = {
  tabs: { id: string; labelKey: string; badgeCount?: number }[]
  selectedId: string
  onSelect(id: string): void
}
```

Source height 42px; horizontal scroll khi cần; không clip font scaling.

## Account và role

### `AccountSummary`

```ts
type AccountSummaryProps = {
  identity: IdentitySummary
  expandable: boolean
  onOpenSwitcher(): void
}
```

Role lấy từ `identity.role`; không nhận `activeRole` duplicate. Có chevron/signifier khi expandable.

### `AccountSwitcher`

```ts
type AccountSwitcherProps = {
  identities: IdentitySummary[]
  selectedIdentityId: ID
  presentation: "bottomSheet" | "popover"
  onSelect(identityId: ID): void
  onDismiss(): void
}
```

Long-press không phải entry duy nhất.

## Discovery

```ts
type SearchFieldProps = {
  value: string
  labelKey: string
  placeholderKey?: string
  actionState?: ActionState
  onChange(value: string): void
  onClear(): void
  onSubmit?(): void
}

type FilterChipProps = {
  id: ID
  labelKey: string
  selected: boolean
  disabled?: boolean
  onPress(id: ID): void
}

type CreatorCardProps = {
  creator: CreatorSummary
  followState: "following" | "notFollowing"
  followActionState: ActionState
  onOpen(creatorId: ID): void
  onToggleFollow(creatorId: ID): void
}
```

Card và Follow button là targets riêng, không nested handler gây double action.

## Social content

### `PostCard`

```ts
type PostCardProps = {
  post: Post
  variant: Post["kind"] // derived, không truyền giá trị mâu thuẫn
  viewerAccess: "allowed" | "locked"
  interaction: PostInteraction
  actionStateByAction?: Partial<Record<"like" | "comment" | "repost" | "share" | "save", ActionState>>
  onOpenAuthor(identityId: ID): void
  onLike(postId: ID): void
  onComment(postId: ID): void
  onRepost(postId: ID): void
  onShare(postId: ID): void
  onToggleSave(postId: ID): void
  onMore(postId: ID): void
  onOpenMembership?(creatorId: ID): void
}
```

- `membersOnly` là visibility/access state, không phải post kind.
- Locked content không mount private body/media vào visual hoặc accessibility tree.
- Desktop reference: header 72px, media 552×358px, action bar 56px, caption khoảng 118px; mobile crop theo Figma.
- External product behavior chờ DEC-009.

`ComposerEntry` chỉ là shell cho đến khi editor controls được chốt trong DEC-013/Figma.

## Profile và Community

```ts
type ProfileHeaderProps = {
  cover?: AssetRef
  avatar?: AssetRef
  displayName: string
  handle: string
  bio?: string
  relationship?: "following" | "notFollowing"
  isOwner: boolean
  primaryActions: ActionConfig[]
}

type ProfileShowcaseEditorProps = {
  availableItems: ShowcaseItem[]
  selectedItemIds: ID[]
  saveState: SaveState
  onToggle(id: ID): void
  onSave(): void
  onDismiss(): void
}

type CommunityHeaderProps = {
  community: CommunitySummary
  membership?: CommunityMembership // missing/left => visitor
  actionState: "idle" | "joining" | "leaving" | "error"
  rankingPoints?: number
  onJoin(): void
  onRequestLeave(): void
}
```

Điểm ở CommunityHeader luôn là ranking points. Leave confirmation nằm ngoài header; `leaving` là transient UI action, không durable status.

## Points, rank và achievement

```ts
type PointBalanceProps = {
  kind: "ranking" | "redeemable"
  value: number
  labelKey: "points.ranking.label" | "points.redeemable.label"
}

type RankingFilterId = "overall" | "topSpenders" | "mostActive"
type RankingFiltersProps = {
  selectedId: RankingFilterId
  onSelect(id: RankingFilterId): void
}

type RankingRowProps = {
  position?: number
  fan: FanSummary
  rankingPoints: number
  isCurrentUser: boolean
  achievement?: AchievementSummary
}
```

Rank/achievement luôn có Community context; unranked không dùng position 0. Không dùng rank/achievement trong Membership access selector.

## Membership

```ts
type MembershipCardProps = {
  tier: MembershipTier // name + price + benefits
  selected: boolean
  active: boolean
  actionState: "idle" | "joining" | "changing" | "error"
  disabled?: boolean
  onSelect(tierId: ID): void
  onPrimaryAction(tierId: ID): void
}
```

- 0..5 tiers/Creator.
- Price slot bắt buộc; amount/currency/cadence chờ DEC-015.
- Desktop reference height 262px; mobile height theo content.

`MembershipDetail` hiển thị name, `price.displayText`, benefits và access summary; không suy ra billing policy.

`CancellationConfirmation` dùng discriminated policy/operation contract trong [P4-07](./05-screens/P4-07-cancel-membership.md).

## Reward

```ts
type RewardCatalogContext = {
  creatorId: ID
  communityId?: ID // semantics blocked DEC-016
}

type RewardCardProps = {
  reward: Reward
  selected: boolean
  canRedeem: boolean
  disabledReasonKey?: string
  onToggle(rewardId: ID): void
}

type RewardSelection =
  | { mode: "single"; rewardId?: ID }
  | { mode: "multi"; rewardIds: ID[] }

type RedemptionSummaryProps = {
  selection: RewardSelection
  rewards: Reward[]
  balanceBefore: number
  totalCost: number
  balanceAfter: number
  noCashPaymentNoticeKey: "reward.noCashPayment"
  operation: "idle" | "processing" | "error"
  onConfirm(): void
  onBack(): void
}
```

- Active selection mode blocked DEC-002.
- Context/entry blocked DEC-016.
- RewardCard luôn hiển thị `type` và `pointCost`; source size 96×196px cần Figma.
- Failure giữ selection và đặt `operation=error`; không tạo composite `selected/error` state.
- Success receipt có mock redemption ID, không claim shipping/fulfillment.

## Buttons

| Variant | Dùng cho | Token |
|---|---|---|
| `primary-coral` | Membership/primary CTA | Coral Rose |
| `community-indigo` | Join/Community/selected nav | Deep Indigo |
| `outline-dark` | Secondary/cancel trước destructive token | Dark border/text |
| `disabled` | Action không khả dụng | Dark 40%; reason không chỉ bằng màu |

Pressed/focus/error/destructive color còn `TBD`.

## Feedback và overlays

- `Confirmation`: title, consequence, explicit actions, operation state.
- `Toast`: transient feedback; accessibility announcement; không chứa thông tin duy nhất.
- `Popover/BottomSheet/Dialog`: dismiss không commit domain state; focus restore.
- Scrim source value: Dark 48% (`rgba(30, 27, 46, 0.48)`).
- Popover shadow: `0 4 16 Dark 12%`; dialog: `0 8 32 Dark 16%`.

## Empty, loading và error

- `Skeleton`: giữ cấu trúc; reduced-motion safe.
- `EmptyState`: reason + valid action.
- `InlineError`: gắn action/field, không chỉ màu.
- `LockedContent`: giải thích access và CTA Membership, không lộ data.
