# S3 — Creator Profile

> Trạng thái: `CONFIRMED-SOURCE`; mobile adaptation: `PROPOSED-SOURCE`.

## Metadata

- Route key: `creatorProfile`
- Roles: Fan, Creator owner
- Sources: SRC-D1; SRC-D2 minimum content; SRC-D21 S3; SRC-D3
- Requirements: FR-PROF-002, FR-DISC-004, FR-COM-001, FR-CRE-001
- Flows: F-A, F-C, F-E

## Mục tiêu

Fan hiểu Creator và đi tới Community/Membership. Creator owner nhận biết chế độ quản trị và mở Dashboard.

## Mobile layout

```text
SafeArea
└── ScrollScreen
    ├── TopBar + back/share/more theo Figma
    ├── Cover
    ├── Avatar + identity + metadata
    ├── Follow button hoặc Owner action
    ├── CTA group: Community | Membership
    ├── StickyTabBar: labels theo Figma
    └── Posts/Media content
```

Desktop reference: cover 165px, avatar 91px, CTA visual 182×35px. Mobile proposal từ D2.1 B040: cover 120px, avatar 80px (`PROPOSED-SOURCE`). Vùng chạm CTA vẫn phải ≥44px; crop theo Figma.

## Variants

- `viewer-not-following`
- `viewer-following`
- `owner`: không hiển thị Follow chính mình; hiển thị “Creator Dashboard” hoặc label Figma.

## Data

- `creatorProfile`
- `followState`
- `communitySummary`
- `membershipSummary`
- `posts[]`, `media[]`
- `isOwner`

## Actions

- Follow/unfollow.
- Mở S4/S6 với đúng `creatorId`.
- Owner mở Dashboard.

## States

- Không có Community/Membership: CTA disabled hoặc ẩn theo Figma, có lý do khi cần.
- Empty post/media tabs.
- Locked member content dùng PostCard locked variant.

## Acceptance

- Creator Profile là entry duy nhất được xác nhận cho Community và Membership trong flow chính.
- Owner variant dựa trên account ownership, không chỉ dựa vào `activeRole`.
- Chuyển S3→S4/S6 giữ đúng Creator context.
