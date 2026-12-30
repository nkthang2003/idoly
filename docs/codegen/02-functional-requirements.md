# 02. Functional Requirements

## Mục đích

Định danh yêu cầu chức năng, nguồn và tiêu chí nghiệm thu cho prototype local/mock.

## Quy ước

- `Must`: prototype cốt lõi.
- `Should`: triển khai khi screen tương ứng thuộc release.
- `Could`: sau khi phần Must ổn định.
- Status dùng enum trong [README.md](./README.md).
- Literal UI copy dùng content keys tiếng Việt và product terms đã accepted trong DEC-004; requirement vẫn mô tả semantics/content key.

## Onboarding và discovery

| ID | Priority | Status | Sources | Requirement | Acceptance tối thiểu |
|---|---|---|---|---|---|
| FR-ONB-001 | Should | `CONFIRMED-SOURCE`, UI `TBD` | SRC-P1, SRC-D1 | Fan chọn sở thích trong onboarding | Lưu local; continue/skip theo Figma được duyệt |
| FR-ONB-002 | Should | `CONFIRMED-SOURCE`, UI `TBD` | SRC-P1 | Fan nhận gợi ý Creator để follow | Fixture list; follow state đồng bộ các screen |
| FR-DISC-001 | Must | `PROPOSED-SOURCE` | SRC-D24, SRC-D3 | Fan duyệt Home personalized feed với semantic `feed.forYou` | PostCard feed có loading, empty, locked states |
| FR-DISC-002 | Must | `CONFIRMED-SOURCE` | SRC-D21, SRC-D3 | Fan tìm Creator ở Explore | Clear query; fixture result; no-result state |
| FR-DISC-003 | Must | `CONFIRMED-SOURCE` | SRC-D21, SRC-D3 | Fan lọc/duyệt Creator theo category | Chip selected state; danh sách cập nhật |
| FR-DISC-004 | Must | `CONFIRMED-SOURCE` | SRC-P1, SRC-D1 | Fan follow/unfollow Creator | `following/notFollowing` đồng bộ trong phiên; có action feedback |

## Bài đăng và tương tác xã hội

| ID | Priority | Status | Sources | Requirement | Acceptance tối thiểu |
|---|---|---|---|---|---|
| FR-SOC-001 | Must | `CONFIRMED-SOURCE` | SRC-P1, SRC-D1, SRC-D21 | Hiển thị bài đăng trong feed/profile/community | Author, time, content, optional media, visibility và actions |
| FR-SOC-002 | Must | `CONFIRMED-SOURCE` | SRC-P1 B028, SRC-D1 B030, SRC-D21 B062 | Fan Like, Comment, Repost, Share và Save/Bookmark | Local interaction state; counts không âm; share/save không bị Repost thay thế |
| FR-SOC-003 | Should | `CONFIRMED-SOURCE` | SRC-P1, SRC-D1, SRC-D3 | Hỗ trợ post kinds regular, poll, announcement, external product, experience share | Kind có deterministic renderer; locked là access state, không phải post kind |
| FR-SOC-004 | Should | `PARTIAL-SOURCE` | SRC-P1 B040, SRC-D1, SRC-D3 | Creator tạo/chỉnh nội dung mock | Draft/publish/schedule; visibility public/members/selected tiers/scheduled; exact controls/validation chờ DEC-013/Figma |
| FR-SOC-005 | Should | `CONFIRMED-SOURCE`, detail `TBD` | SRC-P1, SRC-D21 | Fan xem Posts/Reposts/Comments trên profile | Mỗi tab có data/empty state; detail thread có thể giữ TBD |

## Hồ sơ, identity và Community

| ID | Priority | Status | Sources | Requirement | Acceptance tối thiểu |
|---|---|---|---|---|---|
| FR-PROF-001 | Must | `CONFIRMED-SOURCE` | SRC-P1 B031, SRC-D21 S2, SRC-D3 | Fan xem identity, badge và Community highlights | Hiển thị có chọn lọc, không public toàn bộ hoạt động/chi tiêu |
| FR-PROF-002 | Must | `CONFIRMED-SOURCE` | SRC-D21 S3, SRC-D3 | Fan xem Creator Profile | Header, follow, Posts/Media và CTA Community/Membership |
| FR-PROF-003 | Should | `CONFIRMED-SOURCE`, schema `PROPOSED` | SRC-P1 B031, SRC-D1 B060/B083, SRC-D2 B061, SRC-D3 B053 | Fan chọn Community/rank/achievement/frame/title xuất hiện trên hồ sơ | Selected showcase lưu local; chỉ item được chọn render public |
| FR-PROF-004 | Must | `CONFIRMED-SOURCE` | SRC-P1 B031, SRC-D3 | Privacy-by-default cho identity cộng đồng và chi tiêu | Không public toàn bộ spending hoặc Community history mặc định |
| FR-COM-001 | Must | `CONFIRMED-SOURCE` | SRC-D1, SRC-D21 S3/S4 | Fan vào đúng Community từ Creator Profile | S3 truyền `communityId`; S4 entity suy ra đúng Creator |
| FR-COM-002 | Must | `CONFIRMED-SOURCE` | SRC-D1, SRC-D24, SRC-D3 | Fan join/leave Community | Join local; leave luôn có confirmation; dismiss giữ nguyên state |
| FR-COM-003 | Must | `CONFIRMED-SOURCE` | SRC-D21 S4/S5 | Fan xem Posts/Media/Ranking trong cùng Community | Tab/route giữ cùng `communityId` |
| FR-COM-004 | Should | `CONFIRMED-SOURCE` | SRC-P1, SRC-D2 | Fan thấy badge/rank/achievement theo Community | Không hiển thị như global rank; empty state phù hợp |
| FR-ROLE-001 | Must | `CONFIRMED-SOURCE`, mobile entry `PROPOSED-SOURCE` | SRC-D21 O1, SRC-D24 UX-05, SRC-D3 | Người dùng chuyển identity/role qua Account Switcher | Select cập nhật active identity atomically; dismiss không đổi; giữ domain state; có visible accessible trigger |

## Điểm, rank và achievement

| ID | Priority | Status | Sources | Requirement | Acceptance tối thiểu |
|---|---|---|---|---|---|
| FR-POINT-001 | Must | `CONFIRMED-SOURCE` | SRC-D23, SRC-D24, SRC-D3 | Hiển thị ranking points và redeemable points riêng | Hai fields/content keys riêng; không map vào generic `points` |
| FR-RANK-001 | Must | `CONFIRMED-SOURCE` | SRC-P1, SRC-D21 S5 | Fan xem Ranking theo Community | Position, Fan, ranking points và current-user row |
| FR-RANK-002 | Must | `CONFIRMED-SOURCE`, unvalidated | SRC-P1 B034, SRC-D21 B088, SRC-D24 B062, SRC-D3 | Filter concepts gồm Overall, Top spenders, Most active | Fixture precomputed; selected state rõ; nhãn tiếng Việt qua content keys theo DEC-004 |
| FR-RANK-003 | Should | `CONFIRMED-SOURCE`, formula `TBD` | SRC-P1, SRC-D2 | Hiển thị rank/achievement đạt được | Fixture đã tính sẵn; không tự viết threshold/formula |
| FR-RANK-004 | Must | `TBD` | DEC-006 | Exact weights, formula, threshold, tie-break/recalculation | Không có calculation engine trước decision |
| FR-RANK-005 | Must | `CONFIRMED-SOURCE` | SRC-P1 B034, SRC-D1 B053 | Overall ranking ưu tiên eligible spending đáng kể | Chỉ thể hiện trong fixture/source note; exact weight chờ DEC-006 |
| FR-RANK-006 | Must | `CONFIRMED-SOURCE` | SRC-P1 B034, SRC-D2/D3 | Rank/achievement không cấp quyền nội dung Membership | Access selector chỉ dựa subscription/tier, không dựa rank/achievement |

## Creator Workspace

| ID | Priority | Status | Sources | Requirement | Acceptance tối thiểu |
|---|---|---|---|---|---|
| FR-CRE-001 | Must | `CONFIRMED-SOURCE` | SRC-D1, SRC-D3 | Owner variant S3 mở Creator Dashboard | Owner CTA dựa `CreatorProfile.ownerIdentityId`, không chỉ role |
| FR-CRE-002 | Should | `PARTIAL-SOURCE` | SRC-P1 B037, SRC-D1 B092, SRC-D3 B084 | Creator quản lý Page/Content field groups | Sections, colors, decoration, identity, navigation, visibility, collections có trong schema; controls/validation blocked DEC-013 |
| FR-CRE-003 | Should | `PARTIAL-SOURCE` | SRC-P1 B040, SRC-D1/D3 | Creator quản lý tối đa năm Membership tier | Tier có name, price slot, benefits; không vượt 5; exact price/cycle chờ DEC-015 |
| FR-CRE-004 | Should | `PARTIAL-SOURCE` | SRC-P1 B043/B046, SRC-D1/D3 | Creator quản lý reward catalog | Reward có name, description, type, pointCost; exact controls/validation blocked DEC-013; context blocked DEC-016 |
| FR-CRE-005 | Could | `PARTIAL-SOURCE` | SRC-P1 B049, SRC-D1/D3 | Creator assign/remove Moderator | Action shell có nguồn; permission/policy blocked DEC-008 |

## Membership và nội dung độc quyền

| ID | Priority | Status | Sources | Requirement | Acceptance tối thiểu |
|---|---|---|---|---|---|
| FR-MEM-001 | Must | `CONFIRMED-SOURCE` | SRC-P1, SRC-D21 S6 | Fan xem tối đa năm tier | Card hiển thị name, price slot, benefits và CTA; 0..5 tier |
| FR-MEM-002 | Must | `CONFIRMED-SOURCE`, values `TBD` | SRC-P1 B040, SRC-D1 B086, SRC-D2 B064 | Fan xem tier name, price và benefits | Price display slot bắt buộc; amount/currency/cadence chỉ từ approved fixture/decision |
| FR-MEM-003 | Must | `CONFIRMED-SOURCE` | SRC-P1, SRC-D24 | Fan join/change tier mock | Confirmation; UI operation `joining/changing`; không payment thật |
| FR-MEM-004 | Must | `CONFLICT` | SRC-P1 vs SRC-D21/D24/D3 | Fan hủy Membership | Domain giữ active khi confirmation mở; policy/presentation chờ DEC-001/003 |
| FR-MEM-005 | Must | `CONFIRMED-SOURCE` | SRC-P1, SRC-D3 | Nội dung members-only bị khóa khi thiếu quyền | Không lộ visual/accessibility content; CTA tới Membership |
| FR-MEM-006 | Should | `PARTIAL-SOURCE` | SRC-P1 B040 | Visibility theo selected tiers | Fixture mapping; authoring controls/validation chờ DEC-013 |

## Point Store và reward

| ID | Priority | Status | Sources | Requirement | Acceptance tối thiểu |
|---|---|---|---|---|---|
| FR-REW-001 | Must | `CONFIRMED-SOURCE`; layout `PROPOSED-SOURCE` | SRC-P1, SRC-D21 S7 | Fan xem redeemable balance và reward collection | Chỉ dùng `redeemablePoints`; 2-column mobile là proposal chờ Figma |
| FR-REW-002 | Must | `CONFIRMED-SOURCE` | SRC-D24 UX-06, SRC-D3 | RewardCard hiển thị point cost | Tabular figures; không chỉ hình/tên |
| FR-REW-003 | Must | `PROPOSED-SOURCE` | SRC-D23/D24/D3 | Select/deselect dùng redemption semantics | Content keys tiếng Việt không mang shopping/cart meaning theo DEC-004 |
| FR-REW-004 | Must | `CONFIRMED-SOURCE` | SRC-P1, SRC-D3 | Không redeem khi thiếu điểm | Disabled + reason; không trừ điểm |
| FR-REW-005 | Must | `CONFIRMED-SOURCE` | SRC-P1, SRC-D24/D3 | Fan xác nhận redemption | Summary có selection, total, balance after và no-cash-payment semantic |
| FR-REW-006 | Must | `CONFIRMED-SOURCE` | SRC-P1 | Redemption cập nhật local state idempotently | Trừ redeemable points đúng một lần; ranking points nguyên vẹn; balance không âm |
| FR-REW-007 | Should | `CONFLICT` | SRC-P1, SRC-D21/D24/D3 | Single hay multi selection | Blocked DEC-002; schema dùng discriminated union |
| FR-REW-008 | Must | `CONFLICT` | SRC-P1/D1/D2/D21/D24/D3 | Point Store context/entry/stable key | Blocked DEC-016; không hard-code route theo Community/Membership |

## Safety, notification và external links

| ID | Priority | Status | Sources | Requirement | Acceptance tối thiểu |
|---|---|---|---|---|---|
| FR-SAFE-001 | Should | `CONFIRMED-SOURCE`, UI `TBD` | SRC-P1, SRC-D3 | Fan ẩn nội dung và có undo | Hidden local; undo khôi phục trong phiên |
| FR-SAFE-002 | Should | `CONFIRMED-SOURCE`, UI `TBD` | SRC-P1 | Fan block Creator/account | Filter fixture; không claim backend enforcement |
| FR-SAFE-003 | Should | `CONFIRMED-SOURCE`, UI `TBD` | SRC-P1 B052 | Fan block keyword | Matching fixture content bị ẩn; settings UI TBD |
| FR-MOD-001 | Could | `PARTIAL-SOURCE` | SRC-P1 B049, SRC-D1/D3 | Moderator/Creator thực hiện assign/remove và approved actions | Permission/action matrix blocked DEC-008 |
| FR-NOTIF-001 | Should | `CONFIRMED-SOURCE`, screen `TBD` | SRC-P1, SRC-D3 | Fan xem notification read/unread | Fixture list; target route hợp lệ |
| FR-NOTIF-002 | Should | `CONFIRMED-SOURCE`, UI `TBD` | SRC-P1 B052 | Fan quản lý optional Creator notifications nhưng giữ essential account/transaction/reward categories | Preference không tắt category essential; taxonomy chi tiết TBD |
| FR-EXT-001 | Should | `CONFIRMED-SOURCE` | SRC-P1, SRC-D1/D3 | Post giới thiệu sản phẩm ngoài | External-product card phân biệt link ngoài |
| FR-EXT-002 | Should | `TBD` | DEC-009 | Mở external store | Behavior/disclosure/fallback theo decision; prototype không claim purchase |

## Ràng buộc prototype

| ID | Sources | Requirement |
|---|---|---|
| NFR-PROT-001 | Security baseline | Không lưu secret, payment credential hoặc token thật. |
| NFR-PROT-002 | SRC-P1 release/out-of-scope | Network/service chưa có nguồn dùng fixture/local adapter. |
| NFR-PROT-003 | DEC-005/010 | Persist active identity/follow/Community bằng AsyncStorage schema v1; dirty form chờ DEC-010. |
| NFR-PROT-004 | SRC-D21 | Touch target ≥44×44 logical pixels. |
| NFR-PROT-005 | SRC-D23 | Điểm/rank/reward dùng tabular figures và nhãn loại điểm đầy đủ. |

## Requirement source map

Mỗi hàng trên có `Sources`. Block references quan trọng được ghi trực tiếp; vùng logic đầy đủ nằm trong [00-source-register.md](./00-source-register.md). Nếu behavior không có nguồn, status phải là `PROPOSED`, `TBD` hoặc `CONFLICT`, không dùng `CONFIRMED-SOURCE`.
