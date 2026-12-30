# S5 — Ranking

> Trạng thái: `CONFIRMED-SOURCE`; mobile adaptation: `PROPOSED-SOURCE`; formula: `TBD`.

## Metadata

- Route key: `ranking`
- Role: Fan
- Sources: SRC-P1 B034; SRC-D1 B053; SRC-D21 S5/B088; SRC-D24 B062; SRC-D3
- Requirements: FR-POINT-001, FR-RANK-001..006
- Flow: F-B

## Mục tiêu

Fan hiểu vị trí trong Community, đọc đúng ranking points và nhận biết achievement mà không hiểu rank là quyền Membership.

## Mobile layout

```text
SafeArea
└── Screen
    ├── TopBar + Community context
    ├── RankingFilters
    ├── RankingList
    │   ├── Top-rank emphasis
    │   ├── RankingRow[]
    │   └── CurrentUserRow
    └── Empty/Error state
```

Không ép table desktop lên mobile; row ưu tiên position, identity và ranking points.

## Filters

Source-defined, chưa usability-validated:

- `overall`: nguồn định hướng eligible spending có trọng số đáng kể; exact weight `TBD`.
- `topSpenders`.
- `mostActive`.

Labels dùng content keys tiếng Việt theo DEC-004. Dữ liệu đều precomputed fixture; không client calculation.

## Data/actions/states

- `communityId`, `selectedFilter`, `rankingEntries[]`, `currentFanId`, `achievementDefinitions[]`.
- Chọn filter; optional open Fan Profile/achievement detail theo Figma.
- Ranked, unranked, empty, loading, error; tie data chỉ hiển thị fixture.

## Accessibility

- Row đọc: rank, name, ranking points, achievement.
- Top 1–3/current user không chỉ phân biệt bằng màu.

## Acceptance

- Tabular figures; unranked không dùng position 0.
- Không tính rank/tie/achievement client-side trước DEC-006.
- Access selector cho members-only content không tham chiếu rank/achievement.
