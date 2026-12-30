# O1 — Account Switcher

> Trạng thái: `CONFIRMED-SOURCE`; lối vào/presentation mobile: `TBD`.

## Metadata

- Overlay key: `accountSwitcher` (không phải deep-link route)
- Presentation: desktop overlay/popover; bottom sheet là mobile `PROPOSED`
- Roles: Fan, Creator, Moderator nếu fixture có
- Sources: SRC-D21 O1; SRC-D24 UX-05; SRC-D3
- Requirement: FR-ROLE-001
- Flow: F-E

## Mục tiêu

Chuyển identity/role mà không nhầm với login/logout account khác.

## Mobile component tree

```text
Visible account trigger (label/chevron)
└── BottomSheet (proposal)
    ├── Title + close
    ├── Active identity/derived role
    └── Identity option[]
```

## Data/state

- `identities[]`: id, role, displayName, handle, avatar.
- Persist `activeIdentityId` only; `activeRole` derive từ selected identity.
- Creator ownership derive từ `CreatorProfile.ownerIdentityId`.

## Actions

- Select khác: atomically update active identity, close overlay, update navigation context.
- Select hiện tại/dismiss/back: không đổi identity/domain state.

## Accessibility/acceptance

- Không dùng long-press làm entry duy nhất.
- Trigger có accessible name và signifier.
- Selected option có semantic state; focus restore về trigger.
- Switch giữ follow, Community, subscription và reward state.
- Creator-only nav/CTA chỉ hiện khi canonical ownership match.
- Không render password/login UI.
