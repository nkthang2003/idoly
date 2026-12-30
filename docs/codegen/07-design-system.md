# 07. Design System

## Mục đích

Chuẩn hóa token màu sắc, typography, spacing và layout.

## Nguồn và trạng thái

- Color: `CONFIRMED-SOURCE` từ D2.2.
- Typography: `CONFIRMED-SOURCE` từ D2.3.
- Desktop layout: `CONFIRMED-SOURCE` từ D2.1/D3.
- Mobile adaptation: các số liệu trong D2.1/D2.3 là `PROPOSED-SOURCE` vì nguồn chưa có mobile wireframe high-fidelity.
- Radius, border, shadow và scrim values bên dưới có nguồn cụ thể.
- Motion, error/success/warning/focus/destructive colors còn `TBD`.

## Color tokens

```yaml
color:
  brand:
    coralRose: "#D9335A"
    deepIndigo: "#2D2A6E"
    sunshine: "#FFC24B"
  surface:
    cream: "#FFF9F3"
    white: "#FFFFFF"
  text:
    primary: "#1E1B2E"
    secondary: "#636070" # Dark 68%
    disabled: "#A4A2AC"  # Dark 40%; disabled only
```

### Semantic usage

| Token | Dùng cho | Không dùng cho |
|---|---|---|
| Coral Rose | Membership, primary CTA | Small text trên Cream |
| Deep Indigo | Community, active navigation, selected state | — |
| Sunshine | Points, badge, Top 1–3, reward emphasis | Text trên Cream |
| Cream | Page background, Nav, Rail | Text color |
| White | Content surface, card, dialog | — |
| Dark | Primary text | — |
| Dark 68% | Secondary text | Essential disabled text |
| Dark 40% | Disabled only | Thông tin thiết yếu |

### Contrast từ nguồn

| Pair | Ratio | Rule |
|---|---:|---|
| White / Coral | 4.59:1 | Có thể dùng cho text CTA |
| White / Indigo | 12.59:1 | Tốt cho text/selected state |
| Dark / Sunshine | 10.44:1 | Dùng Dark text trên Sunshine |
| Coral / Cream | 4.40:1 | Không dùng cho chữ nhỏ |
| Sunshine / Cream | 1.54:1 | Không dùng Sunshine làm text |

Không suy ra rằng mọi opacity/mix đều giữ contrast; cần kiểm tra trên implementation thực tế.

## Surface layers

| Layer | Ý nghĩa |
|---|---|
| L0 | Page background |
| L1 | Main content surface |
| L2 | Card/section surface |
| Nổi 1 | Sticky TabBar |
| Nổi 2 | Popover |
| Nổi 3 | Scrim + dialog/sheet |
| Nổi 4 | Toast |

`CONFLICT`: White được mô tả là surface chung, trong khi layer spec có card Cream trên content White và card White trên Rail. Code nên dùng semantic tokens sau, nhưng giá trị cuối phải xác nhận Figma:

```yaml
surface.page: "#FFF9F3"
surface.content: "#FFFFFF"
surface.cardOnContent: "#FFF9F3" # PROPOSED mapping
surface.cardOnRail: "#FFFFFF"     # PROPOSED mapping
```

## Typography

### Font families

```yaml
font.display: "Plus Jakarta Sans"
font.body: "Be Vietnam Pro"
```

- Plus Jakarta Sans: display, heading, điểm và thứ hạng.
- Be Vietnam Pro: body, controls, labels và nội dung tiếng Việt.
- Cần bổ sung asset/license/loading strategy khi stack được chọn.

### Desktop/reference type scale

| Token | Family | Size/line | Weight | Use |
|---|---|---:|---:|---|
| `type-display-lg` | Plus Jakarta Sans | 24/32 | 700 | Display |
| `type-heading-lg` | Plus Jakarta Sans | 20/28 | 700 | Main heading |
| `type-heading-md` | Plus Jakarta Sans | 16/24 | 700 | Section heading |
| `type-heading-sm` | Plus Jakarta Sans | 15/20 | 600 | Small heading |
| `type-body-lg` | Be Vietnam Pro | 15/24 | 400 | Large body |
| `type-body-md` | Be Vietnam Pro | 14/20 | 400 | Default body |
| `type-body-sm` | Be Vietnam Pro | 13/18 | 400 | Secondary body |
| `type-nav-item` | Be Vietnam Pro | 16/24 | 600 | Navigation |
| `type-tab-label` | Be Vietnam Pro | 14/20 | 600 | Tabs |
| `type-button` | Be Vietnam Pro | 14/20 | 600 | Buttons |
| `type-caption-badge` | Be Vietnam Pro; numeric may use Plus Jakarta Sans | 12/16 | 600 | Caption/badge |

### Number formatting

- Điểm, reward cost, rank và badge number dùng tabular figures.
- Không rút gọn số nếu Figma/content spec chưa định nghĩa quy tắc `1.2K`.
- Cho phép system font scaling/Dynamic Type; component không khóa height gây clip.

Mobile type mapping từ D2.3 B025 (`PROPOSED-SOURCE`, chờ Figma mobile):

| Token | Mobile size/line |
|---|---:|
| `type-display-lg` | 20/28 |
| `type-heading-lg` | 18/24 |
| `type-body-lg` | 15/22 |
| `type-nav-item` | 11/14 |
| `type-tab-label` | 13/18 |

Các token không được liệt kê giữ reference scale cho semantic scaffold và phải đối chiếu Figma trước visual completion.

## Spacing và grid

```yaml
spacing.micro: 4
spacing.base: 8
```

Mọi spacing nên là bội số 8; dùng 4 cho căn chỉnh vi mô có chủ ý.

## Shape, border và elevation

Các giá trị sau được ghi rõ trong D2.1 B024/B026 và D2.2 B034:

```yaml
radius:
  sm: 4
  md: 8
  lg: 12
  full: 9999 # semantic “full”; implementation dùng platform-appropriate pill/circle
border.default: 1
shadow.popover: "0 4 16 rgba(30, 27, 46, 0.12)"
shadow.dialog: "0 8 32 rgba(30, 27, 46, 0.16)"
scrim.dialog: "rgba(30, 27, 46, 0.48)"
```

`rgba` là phép biểu diễn trực tiếp Dark với opacity nguồn; kiểm tra lại token Figma khi có file.

### Desktop reference

- Viewport: 1440×900.
- App Shell: Nav 375px, Content 552px, Right Rail 513px.
- Content grid: 6 cột; margin 24px; gutter 24px; column 64px.
- Point Store desktop: 4 cột, cell 96px.

### Breakpoints từ nguồn

| Mode | Width | Rule |
|---|---:|---|
| Desktop | ≥1224px | Full Nav + Content + Rail |
| Tablet | 768–1223px | Nav 80px icon-only, ẩn Rail |
| Mobile | <768px | Một cột, margin 16px, bottom tab 56px, Point Store 2 cột |

Dự án được chủ dự án xác định là ứng dụng di động (`CONFIRMED-USER`). Breakpoint vẫn hữu ích nếu stack hỗ trợ tablet/web companion, nhưng không được dùng desktop shell làm layout mặc định.

## Dimensions đã xác nhận ở nguồn desktop

| Element | Value |
|---|---:|
| Sticky TabBar | 42px |
| Profile cover | 165px |
| Community cover | 119px |
| Avatar | 91px |
| Profile/Community CTA visual | 182×35px |
| MembershipCard | 262px high |
| RewardCard | 96×196px theo D3 |
| Touch target | tối thiểu 44×44px |

### Mobile dimensions từ nguồn

`PROPOSED-SOURCE` từ D2.1 B040, chưa được Figma mobile xác nhận:

| Element | Mobile proposal |
|---|---:|
| Profile cover | 120px |
| Community cover | 96px |
| Avatar | 80px |
| Horizontal screen padding | 16px |
| Bottom tab visual height | 56px + safe-area inset |
| Point Store | 2 columns |

Visual height 32–35px vẫn phải có hit area 44px. Crop/aspect ratio và device-specific dimensions cần Figma.

## Icon, image và assets

- Icon set và license: `TBD`; không import package mới chỉ để gần giống wireframe.
- Dùng asset Figma được cung cấp; không tạo placeholder tùy ý trong code cuối.
- Cover/avatar cần aspect ratio, crop/focal point và fallback được ghi theo node.
- Không dùng emoji thay icon UI trừ khi thiết kế quy định.

## Tokens còn thiếu

Không tự thêm hue trước khi nhóm thống nhất:

- `color.feedback.success`
- `color.feedback.error`
- `color.feedback.warning`
- `color.interaction.focus`
- hover/pressed/selected overlay
- destructive color
- dark mode
- motion duration/easing
- haptic patterns

Trong prototype trước decision, ưu tiên text/icon/border rõ với các màu hiện có; ghi `TBD` ở code/token thay vì tạo palette ngầm.
