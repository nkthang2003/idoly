# 01. Product Scope

## Mục đích

Xác định tầm nhìn, người dùng, phạm vi và giới hạn sản phẩm.

## Target triển khai

`CONFIRMED-USER` Chủ dự án xác định IDOLY là ứng dụng di động. Tám DOCX lại lấy desktop web 1440px làm reference và chỉ đề xuất responsive mobile. Vì vậy mobile là target, còn mọi chi tiết layout mobile chưa map Figma giữ trạng thái `PROPOSED-SOURCE`.

## Product vision

`CONFIRMED-SOURCE` IDOLY là nền tảng kết nối Fan và Creator thông qua mạng xã hội, Community theo từng Creator, Membership, điểm, thứ hạng, thành tích và phần thưởng. Sản phẩm cần giúp Fan tìm đúng cộng đồng, được ghi nhận vì mức độ tham gia và hiểu rõ giá trị của Membership/reward; đồng thời giúp Creator quản lý nội dung và cộng đồng ở mức prototype.

## Release intent

`CONFIRMED-SOURCE` Release hiện tại là prototype giao diện tương tác:

- Front-end only.
- Dữ liệu giả lập và local state.
- Mô phỏng chuyển vai trò Fan/Creator.
- Mô phỏng theo dõi, tham gia Community, Membership và đổi reward.
- Không phụ thuộc backend hoặc dịch vụ thanh toán.

## Vai trò

| Vai trò | Mục tiêu chính | Phạm vi prototype |
|---|---|---|
| Fan | Khám phá Creator, tham gia Community, tương tác, theo dõi rank/achievement, tham gia Membership, đổi reward | Phạm vi chính, có screen map S0–S7 |
| Creator | Quản lý trang, nội dung, Membership, reward, Community và Moderator | Có owner variant và Dashboard mô tả một phần |
| Moderator | Hỗ trợ quản lý Community | Có trong scope sản phẩm nhưng thiếu permission matrix và screen detail |
| Platform administrator | Quản trị nền tảng | Chỉ là vai trò phụ; không thuộc prototype hiện tại |
| External store/brand | Đích liên kết sản phẩm ngoài | Chỉ mô phỏng liên kết, không tích hợp giao dịch |

## Outcome mục tiêu

| ID | Outcome | Trạng thái |
|---|---|---|
| OUT-01 | Fan tìm và tham gia đúng Community của Creator | `ASSUMPTION`, chưa usability test |
| OUT-02 | Fan hiểu rank/achievement, kiểm soát cách thể hiện trên hồ sơ và cảm thấy được ghi nhận | `ASSUMPTION` |
| OUT-03 | Fan hiểu Membership và hệ quả khi đổi/hủy | `ASSUMPTION`, có conflict về thời điểm mất quyền |
| OUT-04 | Fan dùng đúng loại điểm để đổi reward | `ASSUMPTION`; UI phải tách hai ví điểm |
| OUT-05 | Creator hoàn thành tác vụ quản trị cơ bản | `ASSUMPTION`; Dashboard còn thiếu chi tiết |

## Feature scope

`CONFIRMED-SOURCE` Mười nhóm tính năng:

1. Onboarding, chọn sở thích, khám phá và theo dõi Creator.
2. Bài đăng và tương tác xã hội.
3. Hồ sơ Fan và bản sắc cộng đồng.
4. Điểm, thứ hạng và thành tích.
5. Trang và Dashboard Creator.
6. Membership và nội dung độc quyền.
7. Point Store và đổi phần thưởng.
8. Quản lý Community và kiểm duyệt.
9. Thông báo, ẩn và chặn nội dung.
10. Giới thiệu sản phẩm và liên kết cửa hàng ngoài.

## In scope cho code generation

- App shell mobile và điều hướng theo vai trò ở mức mock.
- Screen S0–S7, O1 và P4-07 theo registry.
- Owner variant của Creator Profile và skeleton Creator Dashboard.
- Component dùng chung, design tokens, loading/empty/locked/disabled states.
- Mock fixtures, local transitions và persistence nhẹ nếu framework hỗ trợ.
- Confirmation/toast phản hồi thao tác.
- Accessibility cơ bản và touch target tối thiểu.

## Out of scope

`CONFIRMED-SOURCE` Không sinh hoặc mô phỏng như chức năng thật:

- Backend, database, API production hoặc authentication thật.
- Thanh toán, recurring billing hoặc xử lý tiền.
- Xác minh giao dịch ngoài và tự động cộng điểm.
- Giao hàng/fulfillment reward.
- Recommendation engine, notification service hoặc moderation backend hoàn chỉnh.
- Analytics pipeline production.
- Admin console đầy đủ.

Nếu UI cần biểu diễn các mục này, phải dùng nhãn “Mô phỏng” hoặc trạng thái fixture rõ ràng.

## Product principles

- Creator Profile là điểm vào chính cho Community và Membership.
- Rank/achievement thuộc từng Creator Community, không phải một bảng xếp hạng toàn hệ thống trừ khi có quyết định mới.
- `rankingPoints` là tổng điểm dùng cho rank; `redeemablePoints` là số dư dùng đổi reward.
- Reward là lợi ích đổi bằng điểm; không dùng ngôn ngữ khiến người dùng hiểu là mua bằng tiền.
- Hành động phá hủy hoặc khó đảo ngược phải có confirmation và hậu quả rõ ràng.
- Navigation phải cho biết vai trò đang hoạt động.

## Giả định cần kiểm chứng

- A1: Fan có nhu cầu tham gia Community theo Creator.
- A2: Rank/achievement tạo cảm giác được ghi nhận.
- A3: Cách xếp hạng có liên quan chi tiêu được xem là công bằng.
- A4: Fan phân biệt được hai loại điểm.
- A5: Fan hiểu giá trị và hậu quả của Membership.
- A6: Creator có thể tự cấu hình tier/reward với UI được cung cấp.

Không biến các giả định này thành tuyên bố đã được chứng minh trong copy, analytics hoặc tài liệu marketing.

## KPI

P1 nêu KPI/target dự kiến nhưng chưa có baseline hoặc kết quả test. Mọi KPI giữ trạng thái `ASSUMPTION` cho đến khi nhóm bổ sung nguồn đo, baseline, target và kết quả vào decision log.
