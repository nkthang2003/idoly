---
inclusion: auto
name: idoly-mobile-codegen
description: Hướng dẫn triển khai hoặc sinh mã cho ứng dụng di động IDOLY từ bộ đặc tả hợp nhất.
---

# IDOLY code-generation steering

Đọc `docs/codegen/14-codegen-brief.md` trước khi thay đổi mã và mở các đặc tả liên quan theo liên kết trong tài liệu đó.

## Nguồn chuẩn

- Bắt đầu từ `docs/codegen/README.md`.
- Đọc `docs/codegen/13-decisions-and-tbd.md`; không tự giải quyết blocker.
- Đọc screen spec trong `docs/codegen/05-screens/` và requirement/flow tương ứng.
- Dùng `docs/codegen/07-design-system.md` và `docs/codegen/08-data-and-state.md` cho token/schema.
- Với task triển khai UI: có thể dựng semantic scaffold khi task cho phép, nhưng phải ghi `visual not validated`. Chỉ claim hoàn tất hình ảnh sau khi URL/node/version Figma được ghi tại `docs/codegen/15-figma-handoff.md` và đã đối chiếu screenshot.

## Quy tắc triển khai

- Chủ dự án đã xác nhận target là ứng dụng mobile; tám DOCX vẫn là desktop-first nên mọi mobile adaptation chưa map Figma là `PROPOSED-SOURCE`.
- Đây là front-end prototype dùng mock/local state; framework và target OS còn bị chặn bởi DEC-005.
- Không thêm backend, database, authentication hoặc payment thật.
- Tách `rankingPoints` và `redeemablePoints`.
- Không dùng shopping/cart/payment semantics cho Point Store.
- Không suy đoán phần mang tag `TBD` hoặc `CONFLICT`.
- Touch target tối thiểu 44×44 và hỗ trợ font scaling/accessibility.
- Làm theo từng vertical slice và đối chiếu acceptance scenarios trước khi kết thúc.
