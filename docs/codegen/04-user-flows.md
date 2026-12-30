# 04. User Flows

## Mục đích

Mô tả các luồng F-A đến F-E và chuyển trạng thái.

## Ký hiệu

- `OUT-xx`: product outcome trong `01-product-scope.md`.
- `Sx`: screen trong registry.
- `O1`: Account Switcher overlay; không phải outcome.
- `[state]`: state trước hoặc sau action.
- Flow chỉ dùng local/mock adapter trong release hiện tại.

## F-A — Khám phá Creator và tham gia Community

**Outcome:** OUT-01.  
**Sources:** D1 Design Solution; D2 F-A; D2.4 discovery flow; D3 IA/flows.  
**Precondition:** active identity có role Fan; fixtures có Creator.

```text
S0 Home hoặc S1 Explore
  → chọn Creator
S3 Creator Profile
  → Follow (tùy chọn)
  → chọn Community
S4 Community [visitor = không có active membership entity]
  → Join Community
S4 Community [joined]
  → chọn Ranking tab/action
S5 Ranking [same communityId]
```

**Transitions**

- Follow: `notFollowing → processing → following` và chiều ngược lại.
- Community: no active membership (`visitor`) → `joining` UI state → persisted `joined` entity.
- Leave: `joined → confirmationOpen`; dismiss giữ `joined`; confirm → `leaving` UI state → persisted `left`/no active entity.

**Feedback/edge cases**

- CTA/state đổi sau mock success; error rollback giữ domain state.
- Creator không có Community: ẩn/disable CTA với reason.
- Current user chưa có ranking position: hiển thị unranked semantic, không tự gán hạng.

## F-B — Kiểm soát Fan identity, rank và achievement

**Outcome:** OUT-02; hỗ trợ OUT-04 bằng cách phân biệt loại điểm.  
**Sources:** P1 B031/B034; D1 B060/B083; D2 B061; D3 B053.  
**Precondition:** Fan có thể có hoặc chưa có Community membership/achievement.

```text
S2 Fan Profile
  → xem Community/rank/achievement highlights hiện được công khai
  → mở edit showcase/privacy (presentation TBD)
  → chọn/bỏ Community, rank, achievement, frame, title
  → lưu local preferences
  → tùy chọn mở S4/S5 để xem chi tiết Community/Ranking
```

**Rules**

- Privacy-by-default: không public toàn bộ Community history hoặc spending.
- Rank/achievement luôn gắn Community.
- S4/S5 dùng ranking-points semantic; S7 dùng redeemable-points semantic.
- Overall/Top spenders/Most active dùng fixture precomputed; exact formula/weights/tie-break chờ DEC-006.
- Rank/achievement không cấp quyền Membership content.

## F-C — Tham gia, đổi hoặc hủy Membership

**Outcome:** OUT-03.  
**Precondition:** Fan ở S3 của Creator có 0..5 tier fixtures.

```text
S3 Creator Profile
  → S6 Membership
  → chọn tier và xem name/price/benefits
  → xác nhận Join hoặc Change
S6 Membership [active]
  → request cancel
P4-07 presentation [domain subscription vẫn active]
  → Dismiss/Back hoặc Confirm
```

**Transitions**

- Join: `subscription absent` + UI operation `joining` → `active`.
- Change: domain `active` + UI operation `changing` → `active(newTierId)`.
- Open cancel confirmation: domain vẫn `active`; UI `cancellationConfirmationOpen=true`.
- Confirm: UI operation `cancelling`; domain result phụ thuộc DEC-001 (`cancelled` ngay hoặc `cancellationScheduled`).

**Guardrails**

- Không payment SDK.
- Price slot có nguồn; amount/currency/cadence chờ DEC-015.
- Confirmation nêu hậu quả/thời điểm theo policy, không dùng ngày placeholder.
- Cancel là secondary action; locked content cập nhật theo accepted policy.

## F-D — Chọn và đổi reward

**Outcome:** OUT-04.  
**Precondition:** Fan có reward context hợp lệ và `redeemablePoints` fixture.

```text
Entry S3, S4 hoặc S6 — blocked by DEC-016
  → S7 Point Store [context key theo DEC-016]
  → select reward(s) theo mode DEC-002
  → Redemption Summary
  → Confirm
  → Success + updated redeemable balance
```

**Transitions**

- Reward availability và selection là hai concern riêng.
- UI selection: available ↔ selected; insufficient không cho confirm.
- Operation: `idle → processing → success|error`; failure trả selection về trạng thái trước và gắn operation error.
- Success tạo một Redemption và trừ `redeemablePoints` đúng một lần; `rankingPoints` không đổi.

**Content semantics**

- Dùng content keys cho redeemable balance, select/deselect và no-cash-payment notice.
- Không dùng shopping/cart/payment meaning; dùng content keys tiếng Việt theo DEC-004.

**Open decisions:** DEC-002 (single/multi), DEC-016 (context/entry/stable key).

## F-E — Chuyển identity và quản trị Creator

**Outcome:** OUT-05.  
**Precondition:** Fixtures có Fan identity và Creator owner identity.

```text
Visible account trigger
  → O1 Account Switcher
  → chọn Creator identity
  → activeIdentityId đổi; role derive thành creator
S3 Creator Profile [ownerIdentityId matches]
  → CD Creator Dashboard
  → Page/Content | Membership | Rewards | Community/Moderators
  → edit local draft
  → Save
```

**Transitions**

- Chỉ persist `activeIdentityId`; role được derive.
- Form: `clean → dirty → saving → saved`; `saving → error → retry`.
- Dismiss O1 không đổi identity; switch không xóa Fan domain state.

**Constraints**

- Owner CTA dựa canonical `CreatorProfile.ownerIdentityId`.
- Page/Content, tier, reward và assign/remove Moderator field groups có nguồn; exact controls/validation/permissions chờ DEC-013/008.
- Tier count ≤5; save chỉ cập nhật local repository.

## Failure và cancel behavior dùng chung

- Back/dismiss trước confirmation giữ domain state.
- Double submit bị chặn khi operation `processing/saving/joining/changing/cancelling`.
- Error giữ input/selection và cho retry.
- Toast không chứa thông tin duy nhất.
- Loading cục bộ; không khóa toàn app khi một card/action cập nhật.
