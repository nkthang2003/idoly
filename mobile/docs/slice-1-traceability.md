# Slice 0–1 implementation record

## Status

- Scope: Foundation + Discovery → Creator → Community
- Data: fixtures + Zustand + AsyncStorage v1
- Backend/database/auth/payment: not implemented
- Figma URL received: node `428:12419`
- Visual validation: **not validated** because Figma MCP design context/screenshot/assets are unavailable in the current session

## Traceability

| Requirement | Screen/route | Components/state | Acceptance |
|---|---|---|---|
| FR-DISC-002 | S1 `/explore` | `SearchField`, `filterCreators` | AC-FA-001 |
| FR-DISC-003 | S1 `/explore` | `FilterChip`, combined query/category filter | AC-FA-002 |
| FR-DISC-004 | S1/S3 | `CreatorCard`, `ProfileHeader`, normalized follows | AC-FA-003 |
| FR-PROF-002 | S3 `/creators/[creatorId]` | `ProfileHeader`, owner guard, tabs | AC-FA-004 |
| FR-COM-001 | S3→S4 | `communityId` route; Creator derived from Community | AC-FA-004 |
| FR-COM-002 | S4 `/communities/[communityId]` | join state + leave confirmation | AC-FA-005 |
| FR-POINT-001 | S4 | `PointBalance` reads `rankingPoints` only | AC-FB-003 |
| FR-ROLE-001 | Home/Profile | visible `AccountSwitcher`; role derived from identity | AC-FE-001/002, AC-A11Y-004 |
| NFR-PROT-004 | all controls | minimum 44×44 target | AC-A11Y-001 |

## Implemented states

- Explore: recommendations, combined filters, no result, clear filters.
- Follow: idle, processing, error contract, following/not-following.
- Creator Profile: viewer, owner, no Community, empty Media, locked body hidden from visual/accessibility tree, missing route entity.
- Community: visitor, joining, joined, leave confirmation, leaving/error contract, missing route entity.
- Persistence: schema version 1 with safe fallback to fixtures.

## Deferred by scope or open decisions

- Pixel/layout/asset parity: DEC-012 and Figma MCP access.
- Complete Home/PostCard interactions: Slice 2.
- Complete Ranking rows/filters: Slice 3 and DEC-006 limits.
- Membership: DEC-001/003/015.
- Point Store: DEC-002/016.
- Creator Dashboard forms: DEC-013.
- Final icons/account sheet presentation: open portion of DEC-007.
