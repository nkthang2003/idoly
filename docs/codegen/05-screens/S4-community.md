# S4 — Community

> Trạng thái: `CONFIRMED-SOURCE`; mobile adaptation: `PROPOSED-SOURCE`.

## Metadata

- Route key: `community`
- Roles: Fan; Creator/Moderator variants chưa đủ detail
- Sources: SRC-D1; SRC-D2; SRC-D21 S4; SRC-D3
- Requirements: FR-COM-001..004, FR-POINT-001
- Flows: F-A, F-B

## Mục tiêu

Fan nhận biết đúng Community, tham gia/rời, xem content/ranking và giữ đúng Creator context.

## Mobile layout

```text
SafeArea
└── ScrollScreen
    ├── TopBar + back
    ├── Community cover/header
    ├── Creator/community identity
    ├── Join/Joined action
    ├── PointBalance: ranking points
    ├── StickyTabBar: Posts | Media | Ranking
    └── Tab content / Ranking navigation
```

Desktop reference: cover 119px, avatar 91px, CTA 182×35px. Mobile proposal D2.1 B040: cover 96px, avatar 80px (`PROPOSED-SOURCE`); crop theo Figma.

## Data

- `community`
- `creatorProfile` derived từ `community.creatorId`
- active `CommunityMembership?`
- transient `communityActionState`
- `rankingPoints`
- `rankSummary?`, `achievementSummary?`
- `posts[]`, `media[]`

## Actions

- Join Community.
- Request leave → confirmation; dismiss hoặc confirm.
- Chuyển Posts/Media.
- Chọn Ranking → mở S5 cùng `communityId` (`PROPOSED-SOURCE`).
- S7 chỉ được mở từ S4 nếu DEC-016 chọn Community entry; hiện không có unconditional action.

## States

- `visitor`: không có active membership entity.
- `joined`: membership persisted.
- `joining/leaving/error`: transient action state, không phải durable membership status.
- Empty posts/media/ranking.

## Acceptance

- Route canonical chỉ nhận `communityId`; entity suy ra đúng Creator.
- Header dùng ranking-points semantic, không reward balance.
- Leave luôn có confirmation; dismiss giữ membership joined.
- S4→S5 giữ nguyên `communityId`.
