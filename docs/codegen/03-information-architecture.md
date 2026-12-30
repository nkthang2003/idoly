# 03. Information Architecture

## Mục đích

Định nghĩa route, điều hướng theo vai trò và registry màn hình.

## IA theo miền

```text
IDOLY mobile target (USER-DIRECTIVE-001)
├── Fan Space
│   ├── Home (S0)
│   ├── Explore (S1)
│   ├── Fan Profile (S2)
│   ├── Creator Profile (S3)
│   │   ├── Community (S4)
│   │   │   └── Ranking (S5)
│   │   ├── Membership (S6)
│   │   └── Point Store entry (S7, exact parent/entry blocked by DEC-016)
│   ├── Notifications (TBD screen)
│   └── Account Switcher (O1 overlay)
└── Creator Workspace
    ├── Creator Profile — owner variant
    └── Creator Dashboard (CD)
        ├── Page and Content
        ├── Membership
        ├── Rewards
        └── Community and Moderators
```

## Screen registry

| ID | Tên | Vai trò | Maturity | Spec |
|---|---|---|---|---|
| S0 | Home | Fan, Creator-as-viewer | Defined; mobile visual TBD | [S0-home.md](./05-screens/S0-home.md) |
| S1 | Explore | Fan | Defined; mobile visual TBD | [S1-explore.md](./05-screens/S1-explore.md) |
| S2 | Fan Profile | Fan | Defined; edit/privacy added, visual TBD | [S2-fan-profile.md](./05-screens/S2-fan-profile.md) |
| S3 | Creator Profile | Fan/Creator | Defined, owner variant partial | [S3-creator-profile.md](./05-screens/S3-creator-profile.md) |
| S4 | Community | Fan/Creator/Moderator | Defined for Fan | [S4-community.md](./05-screens/S4-community.md) |
| S5 | Ranking | Fan | Defined; formula blocked | [S5-ranking.md](./05-screens/S5-ranking.md) |
| S6 | Membership | Fan/Creator | Defined; cancellation blocked | [S6-membership.md](./05-screens/S6-membership.md) |
| S7 | Point Store | Fan | Context/entry blocked by DEC-016; selection blocked by DEC-002 | [S7-point-store.md](./05-screens/S7-point-store.md) |
| O1 | Account Switcher | Fan/Creator | Overlay defined; mobile entry/presentation open | [O1-account-switcher.md](./05-screens/O1-account-switcher.md) |
| P4-07 | Cancel Membership | Fan | Presentation and policy conflict | [P4-07-cancel-membership.md](./05-screens/P4-07-cancel-membership.md) |
| CD | Creator Dashboard | Creator/Moderator | Partial | [creator-dashboard.md](./05-screens/creator-dashboard.md) |

## Route contract khái niệm

Tên route thực tế phụ thuộc framework. Route key/params là semantics; path chỉ minh họa.

| Route/event key | Path/presentation minh họa | Params bắt buộc | Status |
|---|---|---|---|
| `home` | `/home` | — | Stable semantic |
| `explore` | `/explore` | `query?`, `categoryId?` | Stable semantic |
| `notifications` | `/notifications` | — | Feature source-backed; screen detail TBD DEC-014 |
| `fanProfile` | `/fans/:fanId` | `fanId` | Stable semantic |
| `creatorProfile` | `/creators/:creatorId` | `creatorId` | Stable semantic |
| `community` | `/communities/:communityId` | `communityId`; derive `creatorId` từ entity | Canonical contract |
| `ranking` | `/communities/:communityId/ranking` | `communityId`, `filter?` | Stable semantic |
| `membership` | `/creators/:creatorId/membership` | `creatorId`, `tierId?` | Stable semantic |
| `requestCancelMembership` | screen/dialog/sheet | `subscriptionId` | Presentation blocked by DEC-003; chỉ register route nếu chọn screen |
| `pointStore` | path TBD | `creatorId` và `communityId?` theo DEC-016 | **Blocked** |
| `accountSwitcher` | overlay/bottom sheet/popover | — | Overlay key, không phải deep-link route |
| `creatorDashboard` | `/creator/dashboard` | active owner identity | Stable semantic, modules partial |

## Ranking presentation

`PROPOSED-SOURCE`: S4 có Ranking tab và S5 là screen riêng trong screen map. Semantic scaffold xử lý thao tác chọn Ranking ở S4 bằng cách mở S5 với cùng `communityId`. Nếu Figma cho thấy nội dung inline hoàn toàn, adapter navigation có thể đổi mà không đổi S5 data/component contract.

## Mobile navigation

Target mobile được chủ dự án xác nhận. Các số liệu sau là `PROPOSED-SOURCE` từ D2.1/D2.3, chờ Figma:

- Một cột, horizontal safe padding 16px.
- Bottom tab visual height 56px cộng safe-area inset.
- Tab list/order: **Home → Explore → Notifications → Profile**.
- Màn chi tiết S3–S7 dùng stack/back semantics.
- Right Rail desktop không xuất hiện; nội dung thiết yếu phải được đặt vào screen/sheet.
- Account Switcher có visible trigger với label/chevron; long-press không phải lối vào duy nhất.

DEC-007 đã chốt thứ tự/nhãn **Trang chủ → Khám phá → Thông báo → Hồ sơ** và visible account trigger. Icons, role indicator, switch presentation và final Figma approval vẫn mở.

## Role-based navigation

- Role được **derive từ active identity**, không lưu hai source of truth.
- Fan identity: Fan Space; Creator Profile là public view.
- Creator owner identity: vẫn có thể xem Fan Space; profile thuộc identity hiện tại hiển thị Dashboard CTA.
- Moderator identity: chỉ hiện công cụ sau DEC-008.
- Chuyển identity không xóa follow, Community membership, reward selection hoặc subscription fixture.

## Navigation invariants

1. S3 → S4 truyền `communityId`; Community entity là nguồn suy ra `creatorId`.
2. S4 → S5 giữ cùng `communityId`.
3. S7 không có canonical parent/path trước DEC-016.
4. Back trở về origin khi có thể; deep link fallback về parent hợp lệ.
5. Dismiss dialog/sheet không commit domain state.
6. Sau redemption success, back/re-render không lặp transaction.
7. Sau đổi identity, root navigation đổi context nhưng domain state không bị xóa.

## Màn hình có trong product scope nhưng thiếu đặc tả

- Onboarding/interests/Creator suggestions.
- Notification list/detail và notification preferences.
- Content controls: hidden content, blocked Creators/keywords.
- Post detail và full comment thread.
- Search results nâng cao.
- Create/Edit/Schedule Post controls.
- My Rewards và Points History.
- Creator Dashboard sub-screens.
- Moderation queue/action detail.

Các màn này giữ `TBD`; coding agent chỉ scaffold khi task cho phép và phải ghi visual/behavior gaps.
