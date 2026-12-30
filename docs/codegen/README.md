# IDOLY Code-generation Specification

> Bộ đặc tả hợp nhất để sinh mã cho ứng dụng di động IDOLY.

## Phạm vi của bộ tài liệu

Bộ tài liệu này tổng hợp tám file DOCX trong `design_doc/` thành một nguồn chuẩn có thể đọc bởi coding agent. Nội dung tập trung vào prototype front-end của IDOLY, sử dụng mock data và local state. Theo yêu cầu trực tiếp của chủ dự án trong phiên này, target mới là **ứng dụng di động**; đây là chỉ đạo mới hơn tài liệu D2.1/D3 vốn mô tả desktop web 1440px và chỉ đề xuất responsive mobile. Bộ tài liệu không tự chọn framework, target OS, backend hoặc quy tắc nghiệp vụ mà nguồn chưa chốt.

## Quy ước trạng thái

| Tag | Ý nghĩa |
|---|---|
| `CONFIRMED-SOURCE` | Được ít nhất một tài liệu nguồn ghi rõ. Chưa đồng nghĩa với đã kiểm thử người dùng. |
| `PROPOSED-SOURCE` | Được tài liệu nguồn đề xuất, nhưng chính nguồn ghi rõ cần kiểm chứng hoặc chưa có wireframe cuối. |
| `PARTIAL-SOURCE` | Nhóm field/action tối thiểu có nguồn, còn control, validation hoặc behavior chi tiết là `TBD`. |
| `PROPOSED` | Phương án do bộ Markdown bổ sung để lấp khoảng trống; không phải quyết định đã duyệt. |
| `ASSUMPTION` | Giả định hoặc hypothesis chưa được kiểm chứng. |
| `TBD` | Thiếu dữ liệu hoặc cần người có thẩm quyền quyết định. |
| `CONFLICT` | Nguồn đưa ra các quy tắc khác nhau. Không được tự chọn khi ảnh hưởng nghiệp vụ. |
| `VALIDATED` | Chỉ dùng sau khi có bằng chứng kiểm thử. Hiện chưa có mục nào ở trạng thái này. |

## Thứ tự ưu tiên nguồn

Thứ tự sau là quy tắc quản trị `PROPOSED`, cần nhóm xác nhận:

1. Quyết định đã được duyệt trong [13-decisions-and-tbd.md](./13-decisions-and-tbd.md).
2. D3, bản tổng hợp hiện hành.
3. D2.1–D2.4, nguồn chi tiết theo layout, màu, typography và interaction.
4. P1, nguồn chuẩn cho product scope và ý định acceptance.
5. D2 và D1, nguồn cho rationale, assumptions và kế hoạch validation.
6. Figma chỉ là nguồn hình ảnh cuối khi URL, page/node và version được ghi vào [15-figma-handoff.md](./15-figma-handoff.md). Nếu Figma khác quyết định nghiệp vụ đã duyệt, phải mở decision mới.

## Cách dùng khi sinh code

1. Đọc [14-codegen-brief.md](./14-codegen-brief.md).
2. Chọn một vertical slice, không sinh toàn bộ ứng dụng trong một lần.
3. Đọc requirement, flow, screen và component tương ứng.
4. Kiểm tra [13-decisions-and-tbd.md](./13-decisions-and-tbd.md). Không triển khai phần có blocker mở.
5. Lấy node Figma theo [15-figma-handoff.md](./15-figma-handoff.md) trước khi tinh chỉnh pixel hoặc asset.
6. Dùng mock contract trong [08-data-and-state.md](./08-data-and-state.md); không thêm API thật.
7. Đối chiếu kịch bản trong [11-acceptance-scenarios.md](./11-acceptance-scenarios.md).

## Chỉ mục

| Tệp | Nội dung |
|---|---|
| [00-source-register.md](./00-source-register.md) | Danh sách nguồn, phạm vi và giới hạn trích xuất |
| [01-product-scope.md](./01-product-scope.md) | Vision, roles, outcomes, in/out of scope |
| [02-functional-requirements.md](./02-functional-requirements.md) | Yêu cầu chức năng có ID ổn định |
| [03-information-architecture.md](./03-information-architecture.md) | Route tree, navigation và screen registry |
| [04-user-flows.md](./04-user-flows.md) | Flow F-A đến F-E |
| [05-screens/](./05-screens/) | Đặc tả từng màn |
| [06-component-contracts.md](./06-component-contracts.md) | Component, props khái niệm, states, events |
| [07-design-system.md](./07-design-system.md) | Design tokens và responsive rules |
| [08-data-and-state.md](./08-data-and-state.md) | Entity, mock schema và state machines |
| [09-interactions-accessibility.md](./09-interactions-accessibility.md) | Interaction feedback và accessibility |
| [10-content-localization.md](./10-content-localization.md) | Thuật ngữ và UI copy |
| [11-acceptance-scenarios.md](./11-acceptance-scenarios.md) | Kịch bản Given/When/Then |
| [12-traceability.md](./12-traceability.md) | Ma trận truy vết |
| [13-decisions-and-tbd.md](./13-decisions-and-tbd.md) | Conflict, blocker và decision log |
| [14-codegen-brief.md](./14-codegen-brief.md) | Preflight và trình tự triển khai cho coding agent |
| [15-figma-handoff.md](./15-figma-handoff.md) | Liên kết node và checklist Figma |

## Mức sẵn sàng hiện tại

| Hạng mục | Mức sẵn sàng | Ghi chú |
|---|---|---|
| Product scope | Cao | Prototype front-end, roles và feature groups đã rõ |
| Design tokens cơ bản | Cao | Màu và typography có số liệu cụ thể |
| Desktop layout | Cao | Có viewport/grid/kích thước chi tiết |
| Mobile layout | Trung bình–thấp | Target mobile do chủ dự án xác nhận; nguồn chỉ có responsive proposal, chưa có mobile wireframe được map |
| Framework-neutral domain/UX spec | Cao | Có requirements, flows, state và component semantics |
| Application scaffolding | Sẵn sàng/đang triển khai | DEC-005 đã chốt React Native/Expo SDK 58, Android 7+ và project trong `mobile/` |
| Fan happy paths | Trung bình | Có flow/screen semantics; visual completion chờ Figma |
| Creator Dashboard | Thấp–trung bình | Thiếu field, validation và permission matrix |
| Mock data/state | Trung bình | Entity/state trong bộ này là schema đề xuất |
| Pixel fidelity | Bị chặn | Chưa có URL/node/version Figma |
| Business rules Membership/Reward | Bị chặn một phần | Còn conflict về hủy Membership và mô hình danh sách đổi thưởng |

## Nguyên tắc không được vi phạm

- Tách `rankingPoints` và `redeemablePoints`; không dùng một trường `points` chung.
- Point Store là đổi quà bằng điểm, không phải thanh toán tiền.
- Mọi tích hợp ngoài phải hiển thị là mô phỏng trong prototype.
- Không ghi KPI hoặc usability outcome là đã đạt; các test trong tài liệu chưa được thực hiện.
- Không tự phát minh token màu, công thức điểm, giá hội viên, quyền Moderator hoặc API contract thật.
- UI sinh ra phải nhắm tới mobile theo chỉ đạo của chủ dự án. Các số đo responsive lấy từ D2.1 phải gắn `PROPOSED-SOURCE` cho đến khi được đối chiếu Figma mobile.
