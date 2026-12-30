# S0 — Home

> Trạng thái: `CONFIRMED-SOURCE`; mobile adaptation: `PROPOSED-SOURCE`.

## Metadata

- Route key: `home`
- Roles: Fan; Creator có thể xem ở viewer context
- Sources: SRC-D1 Fan Space; SRC-D21 S0; SRC-D24 UX-04; SRC-D3 screen specs
- Requirements: FR-DISC-001, FR-SOC-001..003
- Flows: entry cho F-A

## Mục tiêu

Fan xem nội dung phù hợp, nhận biết account/role hiện tại và đi tới Creator hoặc Community mà không nhầm tab Home với global Explore.

## Mobile layout

```text
SafeArea
└── Screen
    ├── TopBar
    │   ├── Brand/title
    │   └── Account/role action
    ├── StickyTabBar: “For you” + các tab còn lại theo Figma
    ├── Composer entry (nếu role/fixture cho phép)
    ├── Feed
    │   └── PostCard[]
    └── BottomTabBar
```

- Dùng semantic `feed.forYou` thay semantic Explore trong Home theo D2.4/D3; label tiếng Việt lấy từ content key theo DEC-004.
- Desktop PostCard tham chiếu: header 72px, media 552×358px, action bar 56px, caption khoảng 118px. Không áp các chiều rộng này trực tiếp lên mobile.

## Data

- `activeIdentity`; role được derive từ identity
- `activeFeedTab`
- `posts[]`
- Derived `followStateByCreatorId` từ normalized `CreatorFollow` entities
- Derived `subscriptionByCreatorId` từ subscriptions

## Actions

- Chuyển feed tab.
- Mở Creator Profile từ author.
- Tương tác PostCard theo fixture.
- Mở Membership khi post bị khóa.
- Mở Account Switcher từ action có signifier rõ.

## States

- Loading: skeleton theo hình dạng PostCard, không dùng text giả.
- Empty: thông báo chưa có bài viết và CTA sang Explore.
- Locked: che nội dung members-only, nêu tier/CTA nếu dữ liệu có.
- Error mock: retry tại feed, không chặn navigation.

## Acceptance

- Home personalized tab không dùng cùng semantic/name với global Explore.
- Feed giữ scroll/state hợp lý khi mở rồi quay lại từ S3.
- Member-locked post không làm lộ caption/media độc quyền.
- Mọi icon action có accessible name và vùng chạm ≥44×44.
