# CD — Creator Dashboard

> Trạng thái: `PARTIAL-SOURCE`; exact controls/validation còn `TBD`.

## Metadata

- Screen ID: `CD`
- Route key: `creatorDashboard`
- Roles: Creator owner; Moderator subset blocked DEC-008
- Sources: SRC-P1 B037/B040/B043/B046/B049; SRC-D1 Creator Workspace/B092; SRC-D2 source O5/F-E (mapped OUT-05); SRC-D3 B084
- Requirements: FR-CRE-001..005, FR-SOC-004, FR-MEM-006
- Flow: F-E

## Mục tiêu

Creator quản trị field/action groups đã có nguồn bằng local/mock state. Đây không phải admin production.

## Source-backed module minimums

| Module | Field/action groups có nguồn | Còn thiếu / blocker |
|---|---|---|
| Page | Sections, colors, decoration, identity, navigation, visibility, content collections | Control mapping, requiredness, validation, exact mobile layout: DEC-013/Figma |
| Content | Draft/publish/schedule; public/members/selected tiers/scheduled visibility | Editor/media fields, validation, upload service |
| Membership | Tier name, price slot, benefits; tối đa 5 | Amount/currency/cadence/change rules DEC-015; controls DEC-013 |
| Rewards | Name, description, type, point cost; examples digital/physical/merchandise/Creator-created | Context DEC-016; controls/validation DEC-013; inventory/fulfillment/expiration TBD |
| Community | Basic settings/summary | Full settings/audit behavior |
| Moderators | Assign/remove Moderator | Permission/action matrix, invite, severity, appeal, audit: DEC-008 |

## Proposed mobile IA

```text
CD Creator Dashboard
├── Module list/overview (Figma TBD)
├── Page & Content
├── Membership
├── Rewards
└── Community & Moderators
```

Module list scaffold được phép; CRUD UI chỉ được tạo khi control/validation cho module đã được chốt.

## Shared form state

`clean → dirty → saving → saved`; `saving → error → retry`. Save chỉ cập nhật local repository. Dirty-exit behavior chờ DEC-010.

## Guards/acceptance

- Canonical owner guard: `CreatorProfile.ownerIdentityId === activeIdentityId`.
- Moderator chỉ thấy approved subset sau DEC-008.
- Tier count không vượt 5.
- Source-backed fields không bị gọi là hoàn toàn chưa biết; exact controls vẫn hiển thị “Chưa đặc tả” thay vì tự phát minh.
- Save chống double submit; không upload/payment/notification/moderation service thật.
