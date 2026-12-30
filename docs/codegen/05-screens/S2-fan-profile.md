# S2 — Fan Profile

> Trạng thái: `CONFIRMED-SOURCE`; mobile adaptation: `PROPOSED-SOURCE`.

## Metadata

- Route key: `fanProfile`
- Roles: Fan; public viewer theo privacy fixture
- Sources: SRC-P1 B031; SRC-D1 B060/B083; SRC-D2 B061; SRC-D21 S2; SRC-D3 B053
- Requirements: FR-PROF-001, FR-PROF-003, FR-PROF-004, FR-SOC-005, FR-COM-004, FR-RANK-003
- Flow: F-B

## Mục tiêu

Fan xem và kiểm soát identity cộng đồng được công khai: Community, rank, achievement, frame và title. Profile không public toàn bộ spending hoặc Community history mặc định.

## Mobile layout

```text
SafeArea
└── ScrollScreen
    ├── Compact TopBar + account action
    ├── Cover
    ├── Avatar + identity + bio
    ├── Edit showcase/privacy action (owner only; presentation TBD)
    ├── Selected Community/rank/achievement highlights
    ├── StickyTabBar: Posts | Reposts | Comments
    └── Tab content
```

Desktop reference: profile cover 165px, avatar 91px. Mobile proposal D2.1 B040: cover 120px, avatar 80px (`PROPOSED-SOURCE`); crop theo Figma.

## Data

- `fan`
- `communityMemberships[]`
- `achievements[]`
- `showcasePreferences`
- `posts[]`, `reposts[]`, `comments[]`
- `isOwner`

## Actions

- Đổi social tab.
- Owner chọn/bỏ Community, rank, achievement, frame, title để public.
- Mở selected Community/achievement detail.
- Mở O1 từ visible account trigger.

## States

- Chưa tham gia Community.
- Có data nhưng chưa chọn highlight: privacy-safe empty showcase.
- Không có achievement.
- Từng social tab có empty state.
- Viewer không phải owner: không render edit controls.

## Acceptance

- Chỉ selected showcase items xuất hiện với public viewer.
- Spending amount/history không public mặc định.
- Rank/achievement luôn kèm Community/Creator context.
- Tab state không đổi identity header.
- Text dài không clip khi font scaling; screen reader đọc nội dung đầy đủ.
