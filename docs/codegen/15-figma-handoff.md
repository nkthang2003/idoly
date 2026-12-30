# 15. Figma Handoff

## Mục đích

Checklist kết nối wireframe Figma với đặc tả và mã nguồn.

## Trạng thái

```yaml
figmaFileUrl: "https://www.figma.com/design/TY0cahqaePXkzGjxnPiyux/Wireframe?node-id=428-12419"
fileKey: "TY0cahqaePXkzGjxnPiyux"
providedNodeId: "428:12419"
approvedVersionOrDate: TBD
wireframesAvailable: confirmedByUser
mobileFrameCoverage: TBD until MCP node inspection
prototypeUrl: TBD
mcpInspectionStatus: blocked-tools-not-exposed
```

Chủ dự án cung cấp URL/node ngày 2026-12-22. Figma MCP đã có endpoint trong cấu hình Kiro nhưng phiên hiện tại không expose tool, và trang Figma động không cung cấp readable design context qua fetch công khai. Vì vậy chưa thể xác định node này chứa screen/frame mobile nào, kiểm tra variants/assets hoặc xác nhận pixel fidelity. Không gán node cho screen cụ thể trước khi lấy metadata và screenshot.

## URL cần cung cấp

Dùng link frame/component cụ thể, ví dụ:

```text
https://figma.com/design/<fileKey>/<fileName>?node-id=<nodeId>
```

Không chỉ gửi link file chung nếu có thể gửi node của từng screen.

## Node đã nhận nhưng chưa phân loại

| File | Node | URL | Received | Inspection |
|---|---|---|---|---|
| Wireframe | `428:12419` | [Mở node Figma](https://www.figma.com/design/TY0cahqaePXkzGjxnPiyux/Wireframe?node-id=428-12419) | 2026-12-22 | Blocked: MCP tools unavailable; screen/version TBD |

## Screen mapping

| Screen | Figma page | Mobile node ID | Tablet node ID | Desktop/reference node ID | Status |
|---|---|---|---|---|---|
| S0 Home | TBD | TBD | TBD | TBD | Missing |
| S1 Explore | TBD | TBD | TBD | TBD | Missing |
| S2 Fan Profile | TBD | TBD | TBD | TBD | Missing |
| S3 Creator Profile | TBD | TBD | TBD | TBD | Missing |
| S4 Community | TBD | TBD | TBD | TBD | Missing |
| S5 Ranking | TBD | TBD | TBD | TBD | Missing |
| S6 Membership | TBD | TBD | TBD | TBD | Missing |
| S7 Point Store | TBD | TBD | TBD | TBD | Missing |
| O1 Account Switcher | TBD | TBD | TBD | TBD | Missing |
| P4-07 Cancel | TBD | TBD | TBD | TBD | Missing |
| CD Creator Dashboard | TBD | TBD | TBD | TBD | Missing/partial |
| Onboarding | TBD | TBD | TBD | TBD | Missing |
| Notifications | TBD | TBD | TBD | TBD | Missing |

## Workflow bắt buộc khi có link

Cho từng screen/component:

1. Trích `fileKey` và `node-id` từ URL.
2. Lấy structured design context của node: auto layout, constraints, dimensions, typography, colors, component variants và spacing.
3. Nếu node quá lớn, lấy metadata trước rồi chia theo child node.
4. Chụp screenshot cùng node làm visual source of truth.
5. Lấy variables/styles nếu file dùng design tokens.
6. Tải/dùng đúng asset được trả về; không thay bằng icon package hoặc placeholder nếu asset đã có.
7. Map Figma values vào token/component trong bộ spec và project conventions.
8. Implement theo vertical slice.
9. So sánh implementation với screenshot ở cùng viewport/device.
10. Ghi deviation vì accessibility/technical constraint vào review/decision.

## Figma inspection checklist

### Frame

- Device/frame size và safe areas.
- Scroll direction và fixed/sticky elements.
- Auto Layout axis, gap, padding, alignment.
- Constraints/resizing.
- Overlay presentation và back/dismiss behavior.

### Components

- Variant/property names.
- Default, pressed, selected, disabled, loading, error, locked states.
- Icon source và size.
- Text wrapping/truncation.
- Touch target khác visual bounds hay không.

### Tokens

- Exact colors/opacity.
- Font family/weight/size/line height/letter spacing.
- Spacing, radius, border, shadows.
- Motion prototype details nếu có.

### Assets

- Asset name, node ID, format, dimensions.
- Crop/focal point.
- Light/dark variant.
- License/ownership nếu asset ngoài Figma team.

## Mobile gaps phải bổ sung trong Figma

- Xác nhận tab proposal Home → Explore → Notifications → Profile, icons, final labels và role indicator.
- Account Switcher visible entry và presentation.
- Mobile layout của S0–S7, không chỉ responsive notes.
- Onboarding.
- Notifications.
- Creator Dashboard và forms.
- P4-07 screen/dialog/sheet.
- Reward selection/summary model.
- Font scaling/long Vietnamese copy examples.
- Loading/empty/error/disabled/locked states.

## Conflict policy

- Figma quyết định visual/layout khi không trái accepted business decision.
- Accepted decision quyết định nghiệp vụ/state/copy consequence.
- Nếu Figma dùng Add to cart nhưng accepted decision dùng redemption semantics, mở issue và không sao chép shopping copy vào code.
- Nếu Figma chỉ có desktop frame, mobile adaptation giữ trạng thái `PROPOSED` cho đến khi Design duyệt.

## Visual validation record template

```md
### <screenId> — <nodeId>

- Figma URL:
- Version/date:
- Target device/viewport:
- Screenshot captured: yes/no
- Design context captured: yes/no
- Assets mapped: yes/no
- Layout match: pass/fail + notes
- Typography match: pass/fail + notes
- Color/token match: pass/fail + notes
- States checked:
- Accessibility deviations:
- Reviewer/date:
```

## Gate khi chưa có Figma

- Được phép: domain/mock types, fixture plan, route semantics và semantic component scaffold nếu task cho phép.
- Chưa được phép coi là hoàn tất: spacing/crop/asset/icon/radius/state visuals hoặc pixel fidelity.
- Mọi semantic scaffold phải ghi `visual not validated` trong task/review cho đến khi mapping table có node/version và validation record đạt.
