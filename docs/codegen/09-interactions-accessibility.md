# 09. Interactions and Accessibility

## Mục đích

Định nghĩa phản hồi tương tác và tiêu chuẩn khả năng tiếp cận.

## Interaction principles

1. Mỗi action phải có signifier, feedback và trạng thái kết quả nhìn thấy được.
2. Optimistic UI chỉ commit domain state khi mock adapter báo thành công; nếu dùng optimistic animation phải rollback rõ.
3. Action phá hủy hoặc ảnh hưởng quyền truy cập cần confirmation và hậu quả cụ thể.
4. User phải có đường quay lại/dismiss trước khi xác nhận.
5. Không dùng toast làm nơi duy nhất thông báo số dư, quyền lợi hoặc lỗi.

## Interaction map

| Pattern | Trigger | Immediate feedback | Completion feedback |
|---|---|---|---|
| Follow | Tap button | Loading/disabled hoặc state transition | Label/state đổi; optional toast |
| Join Community | Tap CTA | Processing | `Joined` state + toast |
| Leave Community | Tap Joined/More | Confirmation | Visitor state + toast |
| Change tab/filter | Tap | Selected indicator | Content cập nhật/skeleton |
| Join/Change Membership | Tap CTA | Confirmation + processing | Active tier state |
| Cancel Membership | Secondary action | Dedicated confirmation | Policy-dependent state |
| Select reward | Tap card/button | Selected border/icon/text | Summary cập nhật |
| Redeem | Confirm | Disable + progress | Balance + success receipt |
| Switch identity | Account trigger + option | Selected state | Active identity đổi; role/navigation được derive |
| Save Creator form | Tap Save | `saving`, disable duplicate submit | `saved` or inline error |

## UX issues từ D2.4

| ID | Vấn đề | Quy tắc trong spec |
|---|---|---|
| UX-01 | Nhầm hai loại điểm | Luôn dùng hai field và hai nhãn riêng |
| UX-02 | “Add to cart” tạo mental model mua hàng | Dùng redemption select/deselect semantics; proposal vi “Chọn đổi/Bỏ chọn”; không checkout/payment copy |
| UX-03 | Cancel Membership giống CTA chính | Dùng secondary outline + confirmation |
| UX-04 | Tab Explore trong Home trùng global Explore | Dùng semantic `feed.forYou`; UI tiếng Việt dùng key đã accepted trong DEC-004 |
| UX-05 | Switch Account thiếu signifier/lối vào mobile | Button có chevron/label; không chỉ long-press |
| UX-06 | RewardCard thiếu chi phí điểm | `pointCost` bắt buộc trên mọi RewardCard |

## Touch, gesture và input

- Touch target ≥44×44px kể cả visual button nhỏ hơn.
- Không phụ thuộc hover trên mobile.
- Long-press chỉ là shortcut, luôn có action thay thế dễ tìm.
- Swipe/gesture destructive phải có undo hoặc confirmation và alternative button.
- Keyboard behavior áp dụng khi chạy tablet/web hoặc có hardware keyboard; focus order theo visual order.
- Form phải giữ input khi mock save lỗi.

## Screen reader semantics

- Icon-only controls có accessible name; decorative image bị loại khỏi accessibility tree.
- Selected tab/chip/account option khai báo selected state.
- Disabled action có lý do trong nearby text/hint, không chỉ disabled property.
- Ranking row đọc theo thứ tự: hạng, tên, điểm xếp hạng, achievement.
- PointBalance đọc cả loại điểm và giá trị.
- RewardCard đọc tên, chi phí, availability và selected state.
- Locked content không đưa nội dung độc quyền vào accessibility tree.
- Toast quan trọng được announce nhưng không cướp focus.
- Dialog/sheet có title, focus initial hợp lý và restore focus khi đóng.

## Text scaling

- Hỗ trợ system font scaling/Dynamic Type.
- Không khóa card/button height nếu text có thể wrap.
- Button label tối đa theo Figma; nếu không vừa, ưu tiên wrap/resize layout hơn ellipsis cho action quan trọng.
- Body text clamp chỉ khi có cách mở rộng hoặc screen reader vẫn đọc nội dung đầy đủ.

## Color và contrast

- Tuân thủ ratios trong design system.
- Coral trên Cream không dùng cho chữ nhỏ.
- Sunshine không dùng làm text trên Cream.
- Top rank, current user, selected, error và disabled phải có text/icon/shape ngoài màu.
- Focus ring token còn `TBD`; implementation web/tablet phải cung cấp focus indicator có contrast đạt chuẩn thay vì bỏ outline.

## Motion và haptics

`TBD`: duration/easing/haptic patterns. Trước khi có token:

- Chỉ dùng platform/default transition ngắn, không tạo animation trang trí phức tạp.
- Tôn trọng reduced motion.
- Skeleton không bắt buộc shimmer; dùng static skeleton khi reduced motion.
- Không dùng animation làm tín hiệu duy nhất về thành công/lỗi.

## Loading, error và retry

- Loading cục bộ ở phạm vi action/card/screen cần thiết.
- Chặn double submit trong `processing/saving`.
- Error copy nói action nào thất bại và cung cấp retry/back khi hợp lý.
- Retry không nhân đôi Redemption hoặc point deduction.
- Offline/network copy không dùng nếu prototype không thực hiện network thật; dùng “Không thể hoàn tất thao tác mô phỏng” khi cần test error fixture.

## Accessibility acceptance checklist

- [ ] Tất cả targets ≥44×44.
- [ ] Có thể hoàn thành F-A, F-C, F-D, F-E không cần long-press/gesture ẩn.
- [ ] Screen reader đọc đúng role/name/state của controls chính.
- [ ] Font scaling không clip CTA, point values hoặc tier benefits.
- [ ] Không có thông tin chỉ truyền bằng màu.
- [ ] Focus được quản lý đúng cho dialog/sheet và keyboard.
- [ ] Reduced motion không làm mất feedback.
- [ ] Locked content không lộ qua accessibility tree.
