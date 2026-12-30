# S1 — Explore

> Trạng thái: `CONFIRMED-SOURCE`; mobile adaptation: `PROPOSED-SOURCE`.

## Metadata

- Route key: `explore`
- Role: Fan
- Sources: SRC-D1 Fan Space; SRC-D21 S1; SRC-D3 screen specs
- Requirements: FR-DISC-002..004
- Flow: F-A

## Mục tiêu

Fan tìm Creator theo tên hoặc category và mở đúng Creator Profile.

## Mobile layout

```text
SafeArea
└── Screen
    ├── TopBar: “Explore”
    ├── SearchField
    ├── Horizontal category chips
    ├── Section header / result count
    ├── CreatorCard collection
    └── BottomTabBar
```

Số cột CreatorCard là `TBD` theo Figma; ưu tiên đọc được tên/handle và touch target hơn mật độ.

## Data

- `query`
- `selectedCategoryId?`
- `categories[]`
- `recommendedCreators[]`
- `searchResults[]`
- Derived `followStateByCreatorId` từ normalized `CreatorFollow` entities

## Actions

- Nhập/xóa query.
- Chọn/bỏ category.
- Follow/unfollow.
- Mở S3 với đúng `creatorId`.

## States

- Initial: recommended Creators.
- Searching/loading: progress không làm mất query.
- No results: hiển thị query và action clear filters.
- No recommendations: fallback message, không hiển thị khung rỗng.

## Accessibility

- SearchField có label, clear button có accessible name.
- Chip dùng selected state semantic, không chỉ đổi màu.
- CreatorCard không lồng nhiều target gây xung đột; follow button là target riêng.

## Acceptance

- Clear query đưa về initial recommendations.
- Category và query có thể kết hợp theo fixture adapter.
- Mở card luôn truyền đúng Creator ID.
- Follow state đồng bộ với S3 và S0 trong cùng phiên.
