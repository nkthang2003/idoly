# 00. Source Register

## Mục đích

Đăng ký nguồn và quy tắc ưu tiên tài liệu.

## Danh sách nguồn

| ID | File | Vai trò | Phần có thẩm quyền | Media nhúng | Lưu ý |
|---|---|---|---|---:|---|
| SRC-P1 | `design_doc/IDOLY_P1_Product_Vision_Nhom_8.docx` | Product vision và release scope | Objective, Release, Features, Analytics, Future work | 11 | Có 11 content control; bảng Point Store bị lặp hai lần |
| SRC-D1 | `design_doc/IDOLY_D1_Design_Solution_Nhom_8.docx` | UX/HCI solution | Personas, problem framing, goals, principles, solution pillars | 4 | Không có nghiên cứu sơ cấp hoặc usability result thực tế |
| SRC-D2 | `design_doc/IDOLY_D2_Vision_Framing_Outcomes_Nhom_8.docx` | Outcome và hypothesis | O1–O5, A1–A6, H1–H5, F-A–F-E, validation plan | 0 | Kết quả validation đều chưa thực hiện |
| SRC-D21 | `design_doc/IDOLY_D2.1_Layout_Nhom_8.docx` | Layout | App shell, grid, responsive proposal, screen map, dimensions | 4 | Desktop 1440×900 là chuẩn gốc; mobile chưa có wireframe |
| SRC-D22 | `design_doc/IDOLY_D2.2_Color_Palette_Nhom_8.docx` | Color system | Semantic colors, contrast, surface layers | 0 | Thiếu success/error/warning/focus/pressed tokens |
| SRC-D23 | `design_doc/IDOLY_D2.3_Typography_Nhom_8.docx` | Typography và terminology | Font pairing, 11 type tokens, responsive type, labels | 0 | Dùng tabular figures cho điểm/rank/giá reward |
| SRC-D24 | `design_doc/IDOLY_D2.4_Interaction_Design_Nhom_8.docx` | Interaction | Norman flows, feedback, UX-01–UX-06 | 0 | Đề xuất sửa wording và state, chưa được usability test |
| SRC-D3 | `design_doc/IDOLY_D3_Design_Solution_Nhom_8.docx` | Bản tổng hợp mới nhất | Scope, IA, flow, screen/component specs, traceability | 15 | Nguồn gần implementation spec nhất nhưng vẫn thiếu mobile/Figma detail |

`Media nhúng` chỉ ghi nhận số file media trong DOCX, không xác nhận đó là các frame cuối trên Figma.

## Vị trí logic trong tài liệu

DOCX không có line number ổn định. Các vùng dưới đây dùng số thứ tự logical body block trong `word/document.xml` từ quá trình trích xuất:

- P1: Objective `B016–B018`; Release `B019–B020`; Features `B025–B056` và `SDT03–SDT11`; Analytics `B060–B076`; Future work `B078–B080`.
- D1: Part 1 `B018–B030`; Research/Problem `B032–B060`; Design Strategy `B062–B074`; Design Solution `B075–B114`; Validation `B116–B137`.
- D2: Part 1 `B020–B030`; Part 2 `B032–B043`; Part 3 `B045–B053`; Part 4 `B055–B067`; Part 5 `B069–B090`.
- D2.1: Part 1 `B008–B044`; Screen map `B047–B050`; Components/screens `B051–B098`; Open issues `B101–B102`.
- D2.2: Part 1 `B009–B029`; Part 2 `B031–B058`.
- D2.3: Fonts/type scale `B010–B025`; Contrast `B027–B029`; Terminology/screens `B034–B048`.
- D2.4: Flows `B035–B057`; Eight Golden Rules `B059–B063`; UX issues `B064–B067`.
- D3: Part 1 `B007–B020`; IA/flows `B022–B029`; Screen specs `B030–B087`; Traceability/validation `B088–B094`.

## Phạm vi đã trích xuất

- Paragraph, heading, bảng thường và content control lồng nhau đã được đọc.
- Nội dung chữ và caption quanh ảnh đã được dùng để tổng hợp.
- Không có URL Figma/prototype trong tám tài liệu.
- Không thể xác nhận pixel, crop, asset, icon hoặc version của các ảnh nhúng so với Figma gốc.
- Không có data model triển khai được dù D1 có nhắc cụm “Data Model”. Không có field, relationship, enum hoặc schema chính thức.

## Quy tắc sử dụng nguồn

1. Mỗi requirement hoặc screen phải có `sources` hoặc liên kết tới requirement có nguồn.
2. Dữ liệu ví dụ như handle, số điểm và ngày tháng không được biến thành constant nghiệp vụ.
3. Khi hai nguồn xung đột, ghi decision trong `13-decisions-and-tbd.md`; không giải quyết âm thầm trong code.
4. Khi Figma được cung cấp, ghi `file`, `page`, `node-id`, `version/date` và screen ID tương ứng trong `15-figma-handoff.md`.
5. Nội dung do bộ Markdown suy ra phải mang tag `PROPOSED`, `ASSUMPTION` hoặc `TBD`.

## Lỗi/chất lượng nguồn đã biết

- P1 lặp nguyên bảng Point Store trong hai content control liên tiếp. Chỉ tạo một nhóm requirement, nhưng traceability ghi cả hai nguồn.
- P1 có lỗi chính tả “Người dùnog”; không sao chép lỗi này vào UI.
- Thuật ngữ trộn Fan/Fans, Creator/Idol, Profile/Idol Profile và tiếng Việt/tiếng Anh.
- Nhiều giá trị như `@currentacctag`, `@idoltag`, `1,250 pt`, `500 pt`, ngày `2/1/2027` là seed/placeholder.
- D1 để trống Lead Designer/Reviewer.
- Các mục validation trong D2/D3 là kế hoạch, không phải kết quả.

## Chỉ đạo ngoài tám DOCX

- `USER-DIRECTIVE-001` (`CONFIRMED-USER`): dự án sẽ được triển khai dưới dạng **ứng dụng di động** và đã có wireframe trên Figma.
- Chỉ đạo này mới hơn D2.1/D3 về target triển khai. Các thông số desktop trong nguồn vẫn được giữ để truy vết; responsive mobile trong D2.1 vẫn là `PROPOSED-SOURCE` cho đến khi URL/node Figma được cung cấp.
- React Native/Expo SDK 58, Android 7+, Expo Router, Zustand, AsyncStorage và npm đã được chốt trong DEC-005 ngày 2026-12-22.

### Namespace khi hợp nhất

D2 gọi outcome là `O1–O5`. Bộ Markdown đổi thành `OUT-01–OUT-05` để tránh trùng `O1` Account Switcher trong screen map. Đây chỉ là namespace codegen, không thay đổi ý nghĩa nguồn.
