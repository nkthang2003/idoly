# 13. Decisions and TBD

## Mục đích

Ghi nhận xung đột, quyết định tạm thời và blocker chưa được chốt.

## Chỉ đạo đã xác nhận

| ID | Decision | Status | Source | Consequence |
|---|---|---|---|---|
| USER-DIRECTIVE-001 | IDOLY sẽ được triển khai thành ứng dụng di động | **ACCEPTED** | Yêu cầu trực tiếp của chủ dự án | Mobile là target; desktop 1440px trong D2.1/D3 chỉ còn là reference nguồn |

## Blockers ưu tiên

| ID | Decision | Status | Owner đề xuất | Options / dữ liệu cần có | Affected |
|---|---|---|---|---|---|
| DEC-001 | Khi hủy Membership, quyền lợi kết thúc lúc nào? | **OPEN — BLOCKER** | Product | `immediate` theo P1 hoặc `endOfPeriod` theo D2.1/D2.4/D3 | FR-MEM-004, S6, P4-07, state/data/copy |
| DEC-002 | Redemption dùng một reward hay danh sách nhiều reward? | **OPEN — BLOCKER** | Product + Design | Single-item; multi-select “redemption list”; không dùng shopping cart semantics | S7, RewardSelection, RedemptionSummary |
| DEC-003 | Cancel confirmation là screen, dialog hay bottom sheet trên mobile? | **OPEN** | Design | D3 nghiêng về screen; D2.1 layer table ghi dialog; mobile sheet là option mới | P4-07, route/back/focus |
| DEC-004 | Locale và product terminology chuẩn là gì? | **ACCEPTED — 2026-12-22** | Project owner | UI tiếng Việt; giữ thuật ngữ `Creator`; mọi literal copy đi qua content key | Toàn bộ UI/i18n |
| DEC-005 | Mobile stack và target OS nào? | **ACCEPTED — 2026-12-22** | Project owner + Tech | React Native 0.88 + Expo SDK 58 + TypeScript; Android 7+ qua Expo Go; Expo Router; Zustand; AsyncStorage schema v1; npm; Jest/RNTL | Architecture và application scaffolding |
| DEC-012 | URL, node IDs và version Figma nào được duyệt? | **OPEN — BLOCKER VISUAL** | Design | Đã nhận file/node `TY0cahqaePXkzGjxnPiyux` / `428:12419`; còn thiếu version/date, screen mapping và MCP design context/screenshot | Mọi screen/component/asset |
| DEC-013 | Control, validation và save behavior cho Creator Dashboard là gì? | **OPEN — BLOCKER MODULE** | Product + Design | Map các field group đã có nguồn sang control, requiredness, validation và permission | Dashboard/forms |
| DEC-016 | Point Store thuộc context nào và được mở từ đâu? | **OPEN — BLOCKER** | Product + Design | Creator-owned, Membership sibling hoặc Community entry; stable key `creatorId`/`communityId`; entry S3/S4/S6 | IA, route, F-D, S4/S7, Reward schema/store |

## Business/UX decisions còn mở

| ID | Decision | Status | Owner đề xuất | Phần đã có nguồn / phần cần quyết định |
|---|---|---|---|---|
| DEC-006 | Công thức rank/achievement, exact weights, threshold, tie-break và recalculation | OPEN | Product | Nguồn đã nêu Overall ưu tiên eligible spending cùng Top spenders/Most active; cần số liệu và công thức cụ thể |
| DEC-007 | Phê duyệt mobile navigation và Account Switcher | **PARTIALLY ACCEPTED — 2026-12-22** | Project owner + Design | Đã chốt thứ tự/nhãn Trang chủ → Khám phá → Thông báo → Hồ sơ và visible account trigger; icons, role indicator, switch presentation và Figma approval còn mở |
| DEC-008 | Moderator permission/action matrix | OPEN | Product/Safety | Nguồn có assign/remove Moderator; cần permissions, severity, appeal và audit behavior |
| DEC-009 | External store link behavior | OPEN | Product/Tech | In-app/system browser, deep link, tracking, fallback và disclosure |
| DEC-010 | Dirty form behavior/persistence | OPEN | Design/Tech | Confirm discard, autosave draft, local persistence/versioning |
| DEC-011 | Missing feedback/focus/destructive tokens | OPEN | Design | Success/error/warning/focus/pressed/destructive values và contrast |
| DEC-014 | Phạm vi onboarding/notifications/secondary screens trong prototype | OPEN | Product | Must-have screens và Figma nodes |
| DEC-015 | Membership amount, currency, cadence và upgrade/downgrade semantics | OPEN | Product | Price slot là source-backed; giá trị/currency/cycle/change rules chưa có |

## Quyết định tạm thời từ nguồn

Các mục sau là `PROPOSED-SOURCE`: có trong D2.x/D3 nhưng chưa có bằng chứng phê duyệt cuối hoặc Figma mobile.

| ID | Provisional decision | Evidence | Nếu đổi cần cập nhật |
|---|---|---|---|
| PROV-001 | D3 ưu tiên hơn source thiết kế cũ khi không có conflict business | D3 là bản tổng hợp mới nhất | README, traceability |
| PROV-002 | Home tab dùng “For you” thay “Explore” | D2.4 UX-04, D3 | S0, content keys |
| PROV-003 | Dùng hai nhãn điểm riêng | D2.3, D2.4, D3 | Screens/data |
| PROV-004 | Reward actions dùng semantics Chọn đổi/Bỏ chọn | D2.3, D2.4, D3 | S7/localization; dùng content key tiếng Việt theo DEC-004, wording vẫn cần review theo slice |
| PROV-005 | Cancel Membership là secondary outline | D2.4, D3 | S6/P4-07, Button variants |
| PROV-006 | Sticky TabBar cao 42px | D2.1–D3 | Design tokens |
| PROV-007 | RewardCard reference 96×196px | D2.1/D3 | S7/design system; D2.3 có chỗ nhắc 108px |
| PROV-008 | Mobile single column, margin 16px, bottom tab 56px, Point Store 2 cột | D2.1 responsive proposal | Mọi mobile screen; cần Figma xác nhận |
| PROV-009 | Mobile bottom tabs theo thứ tự Trang chủ, Khám phá, Thông báo, Hồ sơ | D2.1 B036/B040, D2.3 B025; project owner 2026-12-22 | Thứ tự/nhãn đã accepted trong DEC-007; icons/role entry còn chờ Figma |
| PROV-010 | Dùng `Creator` làm thuật ngữ code/content | P1/D1/D2; project owner 2026-12-22 | **Accepted trong DEC-004**; cập nhật localization nếu decision bị supersede |

## Accepted implementation decisions

### DEC-004 — Locale và terminology

- Status: accepted
- Owner: Project owner
- Date: 2026-12-22
- Decision: UI dùng tiếng Việt; giữ thuật ngữ `Creator`; literal copy được tập trung qua content keys để có thể review/thay đổi mà không sửa component.
- Consequences: S1/S3/S4 và navigation dùng nhãn tiếng Việt; không trộn `Idol` vào UI.

### DEC-005 — Mobile stack và target

- Status: accepted
- Owner: Project owner + Tech
- Date: 2026-12-22
- Decision: React Native 0.88, Expo SDK 58, TypeScript, Expo Router, Zustand, AsyncStorage schema v1, npm, Jest và React Native Testing Library. Target kiểm thử chính là thiết bị Android 7+ chạy Expo Go.
- Build commands: `npm start`, `npm run android`, `npm run lint`, `npm test`, `npm run typecheck` trong `mobile/`.
- Persistence: chỉ active identity, follow và Community membership của prototype; không lưu secret/PII; fixture có reset và migration fallback.
- Consequences: application scaffold nằm tại `mobile/`; backend/database/auth/payment không được thêm.
- Technical source: [Expo SDK reference](https://docs.expo.dev/versions/latest/) cho SDK/React Native/Android baseline.

### DEC-007 — Mobile navigation subset

- Status: partially accepted
- Owner: Project owner + Design
- Date: 2026-12-22
- Accepted: bottom tabs theo thứ tự Trang chủ, Khám phá, Thông báo, Hồ sơ; Account Switcher phải có visible trigger.
- Open: icon assets, role indicator, bottom-sheet presentation và final Figma validation.

### DEC-012 — Figma handoff progress

- Status: open
- Date received: 2026-12-22
- File key: `TY0cahqaePXkzGjxnPiyux`
- Provided node: `428:12419`
- Gap: Figma MCP chưa expose tools trong phiên, nên chưa lấy được metadata, design context, screenshot, assets hoặc version. Node chưa được gán cho screen cụ thể.
- Consequence: chỉ semantic scaffold; `visual not validated` cho đến khi workflow trong `15-figma-handoff.md` hoàn tất.

## Conflict detail

### DEC-001 — Membership cancellation

- P1: quyền truy cập nội dung độc quyền kết thúc ngay khi hủy.
- D2.1/D2.4/D3: quyền lợi còn đến hết chu kỳ.
- Đây là business rule ảnh hưởng state, access và copy; không hòa giải âm thầm trong UI.

### DEC-002 — Reward selection model

- Wireframe dùng Add/Remove to cart và Shopping cart/Redemption.
- P1 loại trừ shopping/payment mental model.
- D2.3/D2.4/D3 đổi sang redemption semantics và nhấn mạnh không thanh toán tiền.
- Schema dùng union single/multi cho đến khi chọn mode; UI không được mặc định multi-select.

### DEC-003 — Cancel presentation

- D2.1 layer model: dialog.
- D2.1 screen description, D2.2 và D3: trang riêng.
- Mobile bottom sheet chỉ là option platform-appropriate, chưa phải source fact.

### DEC-016 — Point Store context

- D1/D2 có chỗ đặt Point Store dưới Creator Profile hoặc mở từ Creator Profile/Community.
- D2.1/D2.4/D3 đặt S7 cạnh Membership và mô tả flow S6 → S7.
- P1 xác định Creator tạo và sở hữu reward catalog.
- Không route S7 cố định theo Community hoặc Membership trước quyết định.

## Code-generation gate

- DEC-005 đã accepted; được scaffold React Native/Expo trong `mobile/`.
- DEC-004 và phần thứ tự/nhãn navigation của DEC-007 đã accepted; các icon/presentation chưa map Figma vẫn giữ semantic scaffold.
- Figma URL/node đã được cung cấp nhưng chưa lấy được context/screenshot/version; mọi UI hiện tại phải ghi rõ “visual not validated” và không được coi là pixel-perfect trước khi DEC-012 hoàn tất.
- Slice phụ thuộc DEC-001/002/003/006/008/013/016 phải dừng ở phần không phụ thuộc decision.

## TBD không chặn toàn dự án

- Icon set, asset license, image crop/focal point.
- Post detail nâng cao và full comment thread UX.
- Analytics event taxonomy/consent.
- Animation duration/easing/haptic.
- Retry/error copy cuối.
- Dark mode và tablet-specific approval.

## Mẫu ghi quyết định

```md
### DEC-XXX — Tên quyết định

- Status: proposed | accepted | rejected | superseded
- Owner:
- Date:
- Context:
- Options considered:
- Decision:
- Rationale:
- Consequences:
- Affected requirements/screens/components:
- Figma/version:
```

Khi một decision được `accepted`, cập nhật file bị ảnh hưởng và traceability trong cùng change. Không chỉ đổi decision log.
