# 12. Traceability

## Mục đích

Liên kết source → requirement → flow → screen/component → acceptance. Source chi tiết nằm trong `02-functional-requirements.md` và `00-source-register.md`.

## Feature map

| Feature | Requirements | Flows | Screens | Primary components | Coverage |
|---|---|---|---|---|---|
| Onboarding/discovery | FR-ONB-*, FR-DISC-* | F-A | Onboarding TBD, S0, S1, S3 | SearchField, FilterChip, CreatorCard | Partial; onboarding GAP |
| Social | FR-SOC-* | F-A/F-B | S0, S2, S3, S4, CD | PostCard, ComposerEntry | Partial |
| Fan identity/privacy | FR-PROF-* | F-B | S2, S3 | ProfileHeader, ProfileShowcaseEditor | Ready semantics; edit visual TBD |
| Community | FR-COM-* | F-A/F-B | S3, S4, S5 | CommunityHeader, Confirmation | Ready semantics |
| Role switching | FR-ROLE-001 | F-E | O1, S3, CD | AccountSummary, AccountSwitcher | Ready semantics; presentation TBD |
| Points/ranking | FR-POINT-*, FR-RANK-* | F-B | S4, S5, S7 | PointBalance, RankingFilters/Row | Formula blocked |
| Creator workspace | FR-CRE-*, FR-SOC-004 | F-E | S3 owner, CD | Form shell | Partial/blocked |
| Membership | FR-MEM-* | F-C | S3, S6, P4-07 | MembershipCard, CancellationConfirmation | Cancellation blocked |
| Point Store | FR-REW-* | F-D | S7 | RewardCard, RedemptionSummary | Context/selection blocked |
| Controls/notifications | FR-SAFE-*, FR-NOTIF-* | TBD | Screens TBD | Preferences TBD | Semantic partial |
| Moderation | FR-MOD-001 | F-E partial | CD TBD | TBD | Blocked DEC-008 |
| External product | FR-EXT-* | Social partial | PostCard | externalProduct renderer | Link behavior blocked |

## Requirement coverage

| Requirement | Flow/screen/component | Acceptance | Status |
|---|---|---|---|
| FR-ONB-001 | Onboarding TBD | AC-ONB-001 | GAP DEC-014/012 |
| FR-ONB-002 | Onboarding/S1 CreatorCard | AC-ONB-001 | GAP visual |
| FR-DISC-001 | F-A, S0, PostCard | AC-SOC-003/004; Home-specific visual GAP | Partial |
| FR-DISC-002 | F-A, S1, SearchField | AC-FA-001 | Covered |
| FR-DISC-003 | F-A, S1, FilterChip | AC-FA-002 | Covered |
| FR-DISC-004 | F-A, S1/S3, CreatorCard | AC-FA-003 | Covered |
| FR-SOC-001 | S0/S2/S3/S4, PostCard | AC-SOC-003/004 | Partial kinds |
| FR-SOC-002 | PostCard/PostInteraction | AC-SOC-001/002 | Covered semantics |
| FR-SOC-003 | PostCard derived variants | AC-SOC-004 | Partial detail |
| FR-SOC-004 | F-E, CD/Composer | AC-FE-003/004 | Blocked controls DEC-013 |
| FR-SOC-005 | F-B, S2 tabs | AC-SOC-001; tab detail GAP | Partial |
| FR-PROF-001 | F-B, S2 | AC-FB-001 | Covered |
| FR-PROF-002 | F-A/F-C, S3 | AC-FA-004 | Covered |
| FR-PROF-003 | F-B, S2, ShowcaseEditor | AC-FB-002 | Covered semantics |
| FR-PROF-004 | F-B, S2 | AC-FB-001 | Covered |
| FR-COM-001 | F-A, S3→S4 | AC-FA-004 | Covered |
| FR-COM-002 | F-A, S4 | AC-FA-005 | Covered |
| FR-COM-003 | F-A/F-B, S4→S5 | AC-FA-004, AC-FB-005 | Covered semantics |
| FR-COM-004 | F-B, S2/S4/S5 | AC-FB-001/004 | Covered |
| FR-ROLE-001 | F-E, O1 | AC-FE-001/002, AC-A11Y-004 | Covered semantics |
| FR-POINT-001 | F-B/F-D, S4/S5/S7 | AC-FB-003 | Covered |
| FR-RANK-001 | F-B, S5/RankingRow | AC-FB-004/005 | Covered |
| FR-RANK-002 | F-B, RankingFilters | AC-FB-005 | Covered with fixtures |
| FR-RANK-003 | F-B, S2/S5 | AC-FB-001/004 | Covered display |
| FR-RANK-004 | — | — | BLOCKED DEC-006 |
| FR-RANK-005 | F-B, overall fixture | AC-FB-005 | Source policy only; formula blocked |
| FR-RANK-006 | F-B/F-C, access selector | AC-FB-006 | Covered |
| FR-CRE-001 | F-E, S3/CD | AC-FE-002 | Covered |
| FR-CRE-002 | F-E, CD Page/Content | AC-FE-003/004 | Partial/blocked DEC-013 |
| FR-CRE-003 | F-E/F-C, CD/S6 | AC-FC-001, AC-FE-003 | Partial DEC-013/015 |
| FR-CRE-004 | F-E/F-D, CD/S7 | AC-FD-003, AC-FE-003 | Blocked DEC-013/016 |
| FR-CRE-005 | F-E, CD | AC-FE-005 | BLOCKED DEC-008 |
| FR-MEM-001 | F-C, S6/MembershipCard | AC-FC-001 | Covered |
| FR-MEM-002 | F-C, S6/MembershipDetail | AC-FC-001 | Values blocked DEC-015 |
| FR-MEM-003 | F-C, S6 | AC-FC-002 | Covered semantics |
| FR-MEM-004 | F-C, S6/P4-07 | AC-FC-003 | BLOCKED DEC-001/003 |
| FR-MEM-005 | F-C, PostCard locked | AC-SOC-003, AC-FB-006 | Covered |
| FR-MEM-006 | F-C/F-E, CD | AC-FE-003 | Partial DEC-013 |
| FR-REW-001 | F-D, S7 | AC-FD-001/003 | Context blocked, content covered |
| FR-REW-002 | F-D, RewardCard | AC-FD-003 | Covered |
| FR-REW-003 | F-D, Reward controls | AC-FD-006 | Covered semantics; locale open |
| FR-REW-004 | F-D, S7/Summary | AC-FD-004 | Covered |
| FR-REW-005 | F-D, Summary | AC-FD-004/006 | Partial until selection mode |
| FR-REW-006 | F-D, reducer | AC-FD-005 | Covered after blockers |
| FR-REW-007 | F-D, RewardSelection | AC-FD-002 | BLOCKED DEC-002 |
| FR-REW-008 | F-D, S7 route/context | AC-FD-001 | BLOCKED DEC-016 |
| FR-SAFE-001 | Controls TBD | AC-CTL-001 | Covered semantics; UI GAP |
| FR-SAFE-002 | Controls TBD | AC-CTL-002 | Covered semantics; UI GAP |
| FR-SAFE-003 | Controls TBD | AC-CTL-002 | Covered semantics; UI GAP |
| FR-MOD-001 | F-E/CD | AC-FE-005 | BLOCKED DEC-008 |
| FR-NOTIF-001 | Notification screen TBD | AC-NOTIF-001 | Partial/UI GAP |
| FR-NOTIF-002 | Preferences TBD | AC-NOTIF-001 | Partial/UI GAP |
| FR-EXT-001 | PostCard externalProduct | AC-SOC-004, AC-PROT-002 | Partial renderer |
| FR-EXT-002 | External link adapter | AC-PROT-002 | BLOCKED DEC-009 |
| NFR-PROT-001 | All | AC-PROT-001 | Covered |
| NFR-PROT-002 | All adapters | AC-PROT-001/002 | Covered |
| NFR-PROT-003 | Persistence | — | Partial: AsyncStorage schema v1 accepted cho active identity/follow/Community; dirty form vẫn blocked DEC-010 |
| NFR-PROT-004 | All controls | AC-A11Y-001 | Covered |
| NFR-PROT-005 | Points/rank/reward | AC-PROT-003 | Covered |

## Screen → source/blocker

| Screen | Primary source | Known blocker |
|---|---|---|
| S0 | D2.1 S0; D2.4 UX-04; D3 | Mobile Figma |
| S1 | D2.1 S1; D3 | Mobile Figma |
| S2 | P1 B031; D1/D2; D2.1 S2; D3 | Edit/privacy visual |
| S3 | D2.1 S3; D1/D2/D3 | Owner CTA/mobile Figma |
| S4 | D2.1 S4; D2/D3 | Mobile Figma; S7 entry conditional DEC-016 |
| S5 | P1 B034; D2.1 S5; D3 | Formula DEC-006 |
| S6 | P1/D2/D2.1/D2.4/D3 | DEC-001/003/015 |
| S7 | P1/D1/D2/D2.1/D2.4/D3 | DEC-002/016 + Figma |
| O1 | D2.1 O1; D2.4 UX-05; D3 | DEC-007/Figma presentation |
| P4-07 | D2.1/D2.2/D2.4/D3 | DEC-001/003 |
| CD | P1/D1/D2/D3 | DEC-008/013/015/016 + Figma |

## Source-defined design proposals

| Rule | Evidence | Status |
|---|---|---|
| Home semantic `feed.forYou` | D2.4 UX-04; D3 | PROPOSED-SOURCE |
| Separate point semantics | D2.3/D2.4/D3 | PROPOSED-SOURCE, strong evidence |
| Redemption select/deselect semantics | D2.3/D2.4/D3 | PROPOSED-SOURCE |
| Cancel secondary outline | D2.4/D3 | PROPOSED-SOURCE |
| Account trigger signifier | D2.4 UX-05 | PROPOSED-SOURCE |
| Reward cost visible | D2.4 UX-06/D3 | PROPOSED-SOURCE |
| TabBar 42px | D2.1–D3 | PROPOSED-SOURCE |
| RewardCard 96×196 | D2.1/D3; D2.3 có 108px mention | CONFLICT/PROPOSED-SOURCE |
| Mobile 16px/56px/2-column | D2.1 | PROPOSED-SOURCE |

## Quy tắc cập nhật

1. Mỗi requirement có source/status.
2. Mỗi behavior có flow hoặc ghi `N/A`.
3. Mỗi requirement có acceptance hoặc `GAP/BLOCKED` rõ.
4. Behavior thay đổi phải cập nhật decision trước code.
5. Figma-derived detail phải có node/version trong handoff.
