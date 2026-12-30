# 11. Acceptance Scenarios

## Mục đích

Kịch bản review prototype; không tự động yêu cầu tạo test suite.

## Coverage notation

- `READY`: đủ semantics để kiểm tra bằng fixtures.
- `BLOCKED`: phụ thuộc accepted decision/Figma.
- `GAP`: feature có nguồn nhưng thiếu screen/detail.

## Onboarding và discovery

### AC-ONB-001 — Onboarding interests — `GAP`

Feature có nguồn nhưng layout/copy/Figma chưa có. Chỉ nghiệm thu sau DEC-014/012.

### AC-FA-001 — Search và clear — `READY`

**Given** S1 có Creator fixtures  
**When** Fan nhập query rồi clear  
**Then** results phản ánh query và clear trả về recommendations ban đầu.

### AC-FA-002 — Category filter — `READY`

**When** Fan chọn category  
**Then** chip có selected semantic và result list cập nhật; query được giữ nếu rule kết hợp được dùng.

### AC-FA-003 — Follow đồng bộ — `READY`

**When** Follow mock thành công  
**Then** normalized follow state nhất quán ở S0/S1/S3; failure giữ state trước.

### AC-FA-004 — Mở đúng Creator/Community — `READY`

**When** Fan mở Creator rồi Community  
**Then** S3 dùng đúng `creatorId`; S4 nhận đúng `communityId` và derive cùng Creator.

### AC-FA-005 — Join/leave confirmation — `READY`

**Given** Fan visitor  
**When** Join thành công  
**Then** persisted membership là joined.  
**When** request Leave rồi dismiss  
**Then** membership vẫn joined.  
**When** confirm Leave thành công  
**Then** viewer trở thành visitor.

## Social

### AC-SOC-001 — Post interaction set — `READY`

**Given** public PostCard  
**When** Fan Like, Repost hoặc Save  
**Then** corresponding `PostInteraction` đổi local, counts hợp lệ và không ảnh hưởng action khác.

### AC-SOC-002 — Share — `READY` ở mức semantic

**When** Fan chọn Share  
**Then** app gọi platform/mock share adapter theo DEC-005; Repost không được dùng thay Share.

### AC-SOC-003 — Locked content — `READY`

**Given** post visibility cần Membership mà Fan không có  
**Then** private body/media không có trong visual/accessibility tree; CTA dẫn S6.

### AC-SOC-004 — Post kinds — `PARTIAL`

Regular/poll/announcement/external-product/experience-share renderer được derive từ `post.kind`; detailed poll/comment/product UX vẫn theo slice/Figma.

## F-B Fan identity, points và Ranking

### AC-FB-001 — Privacy-by-default — `READY`

**Given** Fan có nhiều Community/rank/achievement và spending fixture  
**When** public viewer mở S2  
**Then** chỉ selected showcase items hiển thị; spending/history đầy đủ không public.

### AC-FB-002 — Save showcase — `READY` ở mức local semantics

**When** owner chọn/bỏ showcase item và save mock thành công  
**Then** public showcase phản ánh selection; failure giữ draft để retry.

### AC-FB-003 — Hai loại điểm — `READY`

**Given** ranking/redeemable balances khác nhau  
**Then** S4/S5 dùng ranking-points key và S7 dùng redeemable-points key; không generic `points`.

### AC-FB-004 — Current user unranked — `READY`

Không có position thì UI dùng unranked semantic, không position 0 hoặc client calculation.

### AC-FB-005 — Source ranking filters — `READY` với fixtures

S5 có Overall, Top spenders, Most active filter IDs; selection đổi precomputed entries và giữ `communityId`.

### AC-FB-006 — Rank không cấp access — `READY`

Fan có rank/achievement cao nhưng không có tier phù hợp vẫn không đọc members-only content.

## F-C Membership

### AC-FC-001 — Tier fields/max — `READY`

Mỗi tier render name, price display slot và benefits; Creator không có hơn 5 tiers.

### AC-FC-002 — Join/change mock — `READY`

Join/change đi qua `joining/changing`, kết thúc active tier và không gọi payment service.

### AC-FC-003 — Hủy Membership — `BLOCKED DEC-001/003/015`

Sau decision: opening confirmation giữ domain active; dismiss giữ active; Confirm đi qua `cancelling` và result/access/copy khớp policy.

## F-D Reward redemption

### AC-FD-001 — Context/entry — `BLOCKED DEC-016`

S7 chỉ được nghiệm thu khi parent, entry, stable key và deep-link context được chốt.

### AC-FD-002 — Selection mode — `BLOCKED DEC-002`

UI active đúng một discriminated mode single hoặc multi, không mặc định array/multi khi decision mở.

### AC-FD-003 — Reward fields — `READY`

Mỗi card render name, type, point cost, availability và selected semantic.

### AC-FD-004 — Thiếu điểm — `READY`

Nếu balance < total cost, Confirm disabled với reason; balances không đổi.

### AC-FD-005 — Redemption idempotent — `READY` sau context/selection decisions

Một Confirm tạo một Redemption, trừ redeemable points đúng một lần, không đổi ranking points, balance không âm; duplicate tap bị ignore.

### AC-FD-006 — Không shopping/payment semantics — `READY`

Content keys biểu đạt redemption/select/deselect/no-cash-payment bằng tiếng Việt theo DEC-004; không currency checkout/purchase semantics.

## F-E Account và Creator Dashboard

### AC-FE-001 — Dismiss O1 — `READY`

Dismiss không đổi `activeIdentityId` hoặc domain state.

### AC-FE-002 — Switch identity/derive role — `READY`

Select Creator identity cập nhật một source of truth; role derive thành Creator và owner CTA chỉ hiện khi `ownerIdentityId` match.

### AC-FE-003 — Dashboard minimum fields — `PARTIAL/BLOCKED DEC-013`

Schema giữ source-backed field groups. CRUD UI chỉ nghiệm thu sau khi controls/requiredness/validation được chốt.

### AC-FE-004 — Save state — `READY` cho scaffold

Dirty → saving → saved; duplicate save bị ignore; error giữ draft.

### AC-FE-005 — Moderator — `BLOCKED DEC-008`

Assign/remove và action subset chỉ nghiệm thu sau permission matrix.

## Notification/content controls

### AC-CTL-001 — Hide và undo — `READY` ở mức local semantics

Hide post thêm ID vào preferences; undo xóa ID và khôi phục content.

### AC-CTL-002 — Block Creator/keyword — `READY` ở mức fixture filtering

Blocked Creator/keyword content bị lọc; không claim backend enforcement.

### AC-NOTIF-001 — Essential preferences — `PARTIAL`

Optional Creator/Community notification có thể tắt; account/transaction/reward categories vẫn enabled. Screen UX chờ DEC-014/Figma.

## Accessibility/NFR

| ID | Scenario |
|---|---|
| AC-A11Y-001 | Mọi control chính có hit area ≥44×44. |
| AC-A11Y-002 | Selected/disabled/current-user/Top 1–3/error không chỉ dùng màu. |
| AC-A11Y-003 | Font scaling không clip CTA, point values, price hoặc benefits. |
| AC-A11Y-004 | O1 mở được bằng visible button, không cần long-press. |
| AC-A11Y-005 | Overlay focus vào title/control hợp lý và restore về trigger. |
| AC-PROT-001 | Không secret, real credential, payment SDK, production API/database. |
| AC-PROT-002 | External integration được ghi mock/redirect; không claim purchase/shipping/moderation thật. |
| AC-PROT-003 | Number values dùng tabular figures và point kind label/key đầy đủ. |
