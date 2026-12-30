# S6 — Membership

> Trạng thái: `CONFIRMED-SOURCE`; cancellation policy/presentation: `CONFLICT`.

## Metadata

- Route key: `membership`
- Roles: Fan; Creator config ở CD
- Sources: SRC-P1 B040; SRC-D1 B086; SRC-D2 B064; SRC-D21 S6; SRC-D24; SRC-D3
- Requirements: FR-MEM-001..006
- Flow: F-C

## Mục tiêu

Fan so sánh tối đa năm tier, đọc name/price/benefits, hiểu trạng thái hiện tại và hậu quả join/change/cancel.

## Mobile layout

```text
SafeArea
└── Screen
    ├── TopBar + Creator context
    ├── Current membership summary
    ├── Tier list (0..5)
    ├── MembershipCard/detail: name + price + benefits
    ├── Primary action: Join/Change
    └── Secondary outline action: Cancel (active only)
```

Desktop card reference cao 262px; mobile height theo content/font scaling.

## Data

- `creatorId`
- `membershipTiers[]` (0..5), mỗi tier có price display slot
- `subscription?`
- `membershipOperation: idle|joining|changing|cancelling|error`
- `cancellationConfirmationOpen`
- `currentPeriodEnd?` chỉ dùng theo DEC-001

## Actions/states

- Select/view tier.
- Join/change mock; operation state tách khỏi durable subscription status.
- Request cancel mở P4-07 nhưng subscription vẫn `active`.
- No tiers, no subscription, active, cancellationScheduled, cancelled.

## Conflict

- P1: quyền kết thúc ngay.
- D2.1/D2.4/D3: giữ đến hết chu kỳ.

Policy lấy từ `MembershipCancellationPolicy`; không dùng ngày placeholder.

## Acceptance

- 0..5 tiers; mỗi tier có name, price slot và benefits.
- Cancel không cùng prominence với Join.
- Không payment/billing service thật.
- Confirmation/durable state khớp DEC-001/003/015.
