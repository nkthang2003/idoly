# P4-07 — Cancel Membership Confirmation

> Trạng thái: `CONFLICT`; không triển khai logic cuối cùng trước decision.

## Metadata

- Event: `requestCancelMembership(subscriptionId)`
- Route chỉ tồn tại nếu DEC-003 chọn screen
- Role: Fan có active subscription
- Sources: SRC-P1; SRC-D21; SRC-D22; SRC-D24; SRC-D3
- Requirement: FR-MEM-004
- Flow: F-C

## Mục tiêu

Ngăn hủy nhầm và giải thích đúng thời điểm quyền lợi kết thúc.

## Nội dung bắt buộc

Creator, tier, consequence, effective time theo policy, keep/back action và confirm-cancel action. Literal labels dùng content keys tiếng Việt theo DEC-004.

## Conflicts

- DEC-001: immediate hay end-of-period.
- DEC-003: screen, dialog hay mobile bottom sheet.

## Presentational contract an toàn

```ts
type CancellationPolicyInput =
  | { policy: "immediate" }
  | { policy: "endOfPeriod"; effectiveAt: ISODateTime }

type CancellationConfirmationProps = {
  presentation: "screen" | "dialog" | "bottomSheet"
  subscriptionId: ID
  creatorName: string
  tierName: string
  policy: CancellationPolicyInput
  operation: "idle" | "cancelling" | "error"
  onConfirm(): void
  onKeepMembership(): void
  onDismiss(): void
}
```

Mở confirmation không đổi durable subscription. Chỉ sau Confirm mới vào `cancelling`.

## Acceptance sau decision

- Back/dismiss/Keep giữ subscription active.
- Confirm disabled khi `operation=cancelling`, không phải khi confirmation vừa mở.
- Consequence được screen reader đọc.
- Không dùng ngày `2/1/2027` như constant.
