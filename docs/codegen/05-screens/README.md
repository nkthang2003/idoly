# 05. Screen Specifications

> Registry và quy ước cho đặc tả từng màn hình.

## Mẫu bắt buộc cho mỗi screen

Mỗi screen spec phải nêu:

- `screenId`, route key, roles và sources.
- Requirement IDs và flow IDs.
- Mục tiêu người dùng.
- Mobile layout/component tree.
- Data tối thiểu.
- Actions và state transitions.
- Loading, empty, error, disabled, locked states.
- Accessibility và acceptance.
- Figma file/page/node/version.

## Quy tắc chung

- Mobile-first cho code mới; số đo desktop chỉ là tham chiếu nguồn.
- Safe-area inset phải được tôn trọng ở top/bottom.
- Horizontal padding mobile đề xuất 16px; base spacing 8px.
- Touch target tối thiểu 44×44px.
- Không dùng Right Rail trên mobile.
- Không lấy placeholder trong DOCX làm dữ liệu nghiệp vụ.
- Mọi field chưa được nguồn/Figma định nghĩa phải để `TBD`.

## Figma mapping

Tất cả screen hiện có:

```yaml
figma:
  fileUrl: TBD
  page: TBD
  nodeId: TBD
  versionOrDate: TBD
```

Cập nhật mapping tập trung tại [../15-figma-handoff.md](../15-figma-handoff.md), sau đó sao chép node ID vào screen tương ứng nếu cần.
