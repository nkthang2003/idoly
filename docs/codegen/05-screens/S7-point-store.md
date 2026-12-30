# S7 — Point Store

> Trạng thái: content `CONFIRMED-SOURCE`; mobile layout `PROPOSED-SOURCE`; context/entry `CONFLICT`.

## Metadata

- Route key: `pointStore` (path/params blocked DEC-016)
- Role: Fan
- Sources: SRC-P1 Point Store SDT07/SDT08; SRC-D1/D2; SRC-D21 S7; SRC-D23; SRC-D24 UX-01/02/06; SRC-D3
- Requirements: FR-POINT-001, FR-REW-001..008
- Flow: F-D

## Mục tiêu

Fan xem redeemable balance, hiểu reward type/cost và hoàn thành redemption mà không hiểu nhầm là mua bằng tiền.

## Context conflict

- P1: Creator tạo/sở hữu reward catalog.
- D1/D2 có Creator Profile/Community entry.
- D2.1/D2.4/D3 đặt S7 cạnh S6 và mô tả S6→S7.
- Không hard-code Community header, route hoặc stable key trước DEC-016.

## Mobile layout

```text
SafeArea
└── Screen
    ├── TopBar + RewardCatalogContext (TBD DEC-016)
    ├── PointBalance: redeemable
    ├── Reward grid: 2 columns (PROPOSED-SOURCE)
    │   └── RewardCard[]
    ├── Selection summary entry
    └── Confirmation/Success state
```

RewardCard reference 96×196px theo D3; 2-column/mobile dimensions cần Figma validation.

## Data

- `rewardCatalogContext: { creatorId; communityId? }`
- `redeemablePoints`
- `rewards[]`
- `rewardSelection: { mode: single; rewardId? } | { mode: multi; rewardIds[] }` — active mode blocked DEC-002
- `redemptionOperation: idle|processing|success|error`
- `redemptions[]`

## Rules/actions

- Reward availability tách khỏi selection/operation.
- Select/deselect qua locale content keys, không shopping semantics.
- Card luôn hiển thị reward type và point cost.
- Insufficient points disable confirm với reason.
- Success trừ redeemable points đúng một lần; ranking points không đổi.
- Error giữ selection và hiển thị operation error.

## Acceptance

- Dùng redeemable-points semantic và label tiếng Việt qua content key theo DEC-004.
- Summary có balance before/after và no-cash-payment semantic.
- Double tap không tạo hai Redemption; balance không âm.
- Không triển khai final route/entry trước DEC-016 hoặc selection mode trước DEC-002.
