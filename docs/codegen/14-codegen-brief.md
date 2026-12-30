# 14. Code-generation Brief

## Mục đích

Chỉ dẫn ngắn gọn cho coding agent trước khi triển khai.

## Trạng thái hiện tại

IDOLY có đặc tả framework-neutral cho product scope, domain/mock contracts, component semantics và các Fan flow không vướng business conflict. **DEC-005 đã được accepted ngày 2026-12-22** và application scaffold React Native/Expo nằm trong `mobile/`. UI được dựng ở mức semantic scaffold; visual completion/pixel fidelity vẫn bị chặn cho đến khi node Figma trong DEC-012 có design context, screenshot, asset mapping và version.

## Đọc trước khi code

1. [README.md](./README.md)
2. [13-decisions-and-tbd.md](./13-decisions-and-tbd.md)
3. Requirement/flow/screen của vertical slice.
4. [07-design-system.md](./07-design-system.md), [08-data-and-state.md](./08-data-and-state.md), [09-interactions-accessibility.md](./09-interactions-accessibility.md).
5. [15-figma-handoff.md](./15-figma-handoff.md) và node Figma tương ứng.

## Preflight bắt buộc

Trước khi scaffold ứng dụng:

- [x] DEC-005 đã chốt React Native/Expo SDK 58, Android 7+, Expo Router, Zustand, AsyncStorage, npm và test commands.
- [x] Convention: ứng dụng trong `mobile/`, source trong `mobile/src/`, lint/typecheck/test qua npm scripts.
- [x] Slice 0 và Slice 1 không phụ thuộc decision nghiệp vụ đang OPEN.
- [x] Mock fixtures và acceptance scenarios AC-FA-001..005 đã được xác định.

Trước khi đánh dấu một UI slice là hoàn tất về hình ảnh:

- [ ] DEC-012 có Figma URL, mobile node và version cho slice.
- [ ] Có design context, screenshot và asset mapping của cùng node.

Nếu chưa có stack, chỉ chuẩn hóa framework-neutral contracts. Nếu chưa có Figma, chỉ dựng semantic scaffold khi task cho phép và phải ghi `visual not validated`; không claim pixel fidelity.

## Source precedence

1. Accepted decision.
2. D3.
3. D2.1–D2.4.
4. P1 cho product scope.
5. D2/D1 cho rationale/assumptions.
6. Figma cho visual/layout cuối, miễn không mâu thuẫn business decision.

## Non-negotiable rules

- Prototype front-end only; mock/local state.
- Không payment, backend, database, authentication thật.
- Không field `points` chung; dùng `rankingPoints` và `redeemablePoints`.
- Không tự tính rank/achievement khi DEC-006 mở.
- Point Store không dùng shopping/payment semantics.
- Không hard-code cancellation behavior khi DEC-001 mở.
- Không sinh Moderator logic khi DEC-008 mở.
- Không thêm màu/icon package/asset placeholder để đoán Figma.
- Touch target ≥44×44 và support font scaling.

## Trình tự triển khai đề xuất

### Slice 0 — Foundation

DEC-005 đã accepted:

- Scaffold mobile framework và build configuration.
- Design tokens đã xác nhận, gồm source-proposed mobile values được gắn rõ.
- Typography/font loading strategy.
- Entity/fixture repository.
- Identity-derived role/session store.
- Navigation shell và accessibility primitives.

### Slice 1 — Discovery → Creator → Community

- S1, S3, S4.
- SearchField, CreatorCard, ProfileHeader, CommunityHeader.
- Follow/join states.
- Acceptance AC-FA-001..004.

### Slice 2 — Home và social cards

- S0 và PostCard variants cần thiết.
- Public/locked states.
- Không mở rộng editor/comment detail nếu không có task riêng.

### Slice 3 — Ranking

- S5 với fixture precomputed.
- PointBalance và RankingRow.
- Không calculation engine.

### Slice 4 — Membership

Chỉ sau DEC-001/003/015 hoặc giới hạn rõ phạm vi presentational:

- S6/P4-07.
- Membership state machine.
- Locked access behavior.

### Slice 5 — Point Store

Chỉ sau DEC-002 và DEC-016:

- S7, RewardCard, summary, idempotent local redemption.
- Route/context key khớp quyết định Point Store.

### Slice 6 — Creator Workspace

Chỉ sau DEC-013/008 cho module liên quan:

- Owner guard, Dashboard modules và form state.

## Mỗi vertical slice phải có

- Route/params và ownership/context guard.
- Loading, empty, error, disabled/locked states.
- Mock fixture bao phủ happy path và ít nhất một edge state.
- Accessibility labels/states/touch sizes.
- Mapping requirement → screen → component → acceptance.
- Figma screenshot/context cho slice đã hoàn tất hình ảnh; semantic scaffold chưa có Figma phải ghi `visual not validated`.

## Không làm

- Không triển khai toàn bộ feature set trong một commit/task nếu chỉ được yêu cầu một screen.
- Không “hoàn thiện” phần `TBD` bằng phỏng đoán.
- Không dùng ngày/số điểm/handle từ DOCX làm constant.
- Không gọi action local là thanh toán, giao hàng, xác minh hoặc moderation thật.
- Không bỏ qua screen states để chỉ dựng happy-path screenshot.

## Definition of done cho semantic scaffold

- [ ] Đúng requirement và không vượt scope.
- [ ] State transitions khớp data spec.
- [ ] Loading/empty/error/locked/disabled semantics được định nghĩa.
- [ ] Accessibility labels/states/touch sizes được định nghĩa.
- [ ] Phần chưa có Figma được gắn `visual not validated`.

## Definition of done cho UI đã hoàn tất hình ảnh

Bao gồm toàn bộ semantic scaffold và:

- [ ] Đúng node/version Figma; đã đối chiếu screenshot.
- [ ] Dùng token/component hiện có thay vì duplicate.
- [ ] Loading/empty/error/locked/disabled render đúng.
- [ ] Accessibility checklist đạt trên target platform.
- [ ] Acceptance scenarios của slice được kiểm tra.
- [ ] Deviation khỏi Figma/spec được ghi rõ.
- [ ] Không còn placeholder không được ghi nhận.
