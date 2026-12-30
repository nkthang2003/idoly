# 10. Content and Localization

## Mục đích

Chuẩn hóa thuật ngữ, nhãn giao diện và định dạng nội dung.

## Locale policy

Ngôn ngữ giao diện đã được chốt là **tiếng Việt** trong DEC-004 ngày 2026-12-22. Quy tắc triển khai:

- Dùng content key tập trung trong code, không hard-code rải rác.
- Giữ các product terms `Fan`, `Creator`, `Community` và `Membership` như decision; phần mô tả/hành động dùng tiếng Việt.
- Không trộn `Idol` với `Creator` hoặc nhiều cách dịch cho cùng một khái niệm trong một flow.
- Wording chưa qua content review vẫn có thể thay đổi mà không đổi component/domain contract.

## Thuật ngữ chuẩn

| Khái niệm code | UI tiếng Việt đề xuất | Tránh dùng | Lý do |
|---|---|---|---|
| `fan` | Fan | Fans khi nói một người | Nhất quán |
| `creator` | Creator (`ACCEPTED`) | Idol xen kẽ | DEC-004 giữ product term Creator |
| `community` | Community (`ACCEPTED`) | Nhóm/Cộng đồng xen kẽ | Giữ product term ổn định |
| `membership` | Membership (`ACCEPTED`) | Subscription/Gói hội viên xen kẽ | Giữ product term ổn định |
| `rankingPoints` | Điểm xếp hạng | Current Points, Điểm hiện tại | Phân biệt ví điểm |
| `redeemablePoints` | Điểm đổi thưởng khả dụng | Current Points | Phân biệt ví điểm |
| `reward` | Phần thưởng | Product khi thực chất là reward | Tránh mental model mua hàng |
| `selectReward` | Chọn đổi | Add to cart | Không phải shopping/payment |
| `deselectReward` | Bỏ chọn | Remove from cart | Nhất quán |
| `redemption` | Đổi thưởng | Checkout/Purchase | Không thanh toán tiền |
| `homeFeedTab` | For you | Explore | Tránh trùng global Explore |

## Canonical semantics hiện tại

Các hàng dưới đây là content semantics/key tiếng Việt theo DEC-004. Wording có thể tiếp tục được content review nhưng không đổi domain semantics.

| Context | Content key / proposal |
|---|---|
| Home personalized tab | `feed.forYou`; proposal: `For you` |
| Global discovery | `nav.explore`; proposal: `Explore` |
| Ranking balance | `points.ranking.label`; proposal vi: `Điểm xếp hạng` |
| Store balance | `points.redeemable.label`; proposal vi: `Điểm đổi thưởng khả dụng` |
| Reward select | `reward.select`; proposal vi: `Chọn đổi` |
| Reward deselect | `reward.deselect`; proposal vi: `Bỏ chọn` |
| Redemption notice | `reward.noCashPayment`; meaning: không có thanh toán tiền |
| Empty unranked | `ranking.unranked` |

## Membership copy rules

Copy hủy phải được sinh từ policy, không hard-code:

```text
immediate:
  “Quyền lợi sẽ kết thúc ngay sau khi bạn xác nhận hủy.”

endOfPeriod:
  “Quyền lợi vẫn có hiệu lực đến {formattedDate}.”
```

Hai câu trên là wording `PROPOSED`; cần content review. Không dùng ngày ví dụ từ DOCX.

## Reward copy rules

- Card: reward name, formatted point cost và reward type qua locale keys.
- Thiếu điểm: dùng key `reward.insufficientPoints` với meaning “không đủ redeemable points”.
- Summary: reward selection, total points, balance after và `reward.noCashPayment`.
- Không dùng shopping/purchase/payment meaning trừ khi future scope có decision.

## Number/date formatting

- Dùng locale formatter, không nối chuỗi thủ công.
- Điểm/rank dùng tabular figures.
- Date dùng locale đã chốt; lưu ISO trong data.
- Không dùng `2/1/2027` khi có thể mơ hồ ngày/tháng.
- Plural/count rules đi qua localization system khi stack được chọn.

## Handles và seed content

- `@currentacctag`, `@youridolacctag`, `@idoltag` là placeholder.
- `1,250 pt`, `500 pt` là ví dụ, không phải default balance.
- “Idol's Community” là placeholder, không phải tên Community thật.
- Fixture nên dùng tên hư cấu trung tính và được đánh dấu demo.

## Error copy principles

- Nêu thao tác thất bại: “Không thể lưu thay đổi”, không dùng “Có lỗi xảy ra” một mình.
- Nêu bước tiếp theo: “Thử lại” hoặc “Quay lại”.
- Không nói network/server khi prototype không có network/server.
- Disabled reason hiển thị gần control và được screen reader đọc.

## External link disclosure

Trước khi mở external store, copy phải cho biết người dùng rời IDOLY. Wording và presentation chờ DEC-009.

## Content keys đề xuất

```text
nav.home
nav.explore
nav.notifications
nav.profile
feed.forYou
points.ranking.label
points.redeemable.label
reward.select
reward.deselect
reward.noCashPayment
membership.join
membership.change
membership.cancel
membership.cancel.immediateConsequence
membership.cancel.endOfPeriodConsequence
community.join
community.joined
community.leave
state.empty
state.retry
```

Key list là `PROPOSED`; điều chỉnh theo convention i18n của stack.

## Terminology decision

DEC-004 đã accepted ngày 2026-12-22: giao diện dùng tiếng Việt và giữ `Creator` làm product term trong code/content. Không dùng `Idol` cho cùng khái niệm. Mọi literal copy vẫn đi qua content key để hỗ trợ content review và localization sau này.
