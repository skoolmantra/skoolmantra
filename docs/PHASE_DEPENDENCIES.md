# SkoolMantra — Phase Dependencies & Gating Rules

```mermaid
flowchart TD
    P0["Phase 0: Audit Consolidation & Freeze"] --> P1["Phase 1: 43-Module Data Structure"]
    P0 --> P2["Phase 2: Global Design & Nav Parity"]
    P1 --> P3["Phase 3: Homepage Complete Experience"]
    P2 --> P3
    P1 --> P4["Phase 4: Complete Modules Ecosystem"]
    P2 --> P4
    P2 --> P5["Phase 5: AI Page & AI Experience"]
    P1 --> P6["Phase 6: Pricing, Compare & Solutions"]
    P2 --> P6
    P2 --> P7["Phase 7: Company & Conversion Pages"]
    P3 --> P8["Phase 8: Resources, Support & Legal"]
    P4 --> P8
    P5 --> P8
    P6 --> P8
    P7 --> P8
    P8 --> P9["Phase 9: Production Readiness & Final Audit"]
```

## Phase Entry Gates & Blockers

| Phase | Hard Dependencies | External / Business Inputs Required | Can Start Now? |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Phase 0 sign-off | Approved 43-module inventory (names + categories) | Blocked on 43-module list |
| **Phase 2** | Phase 0 sign-off | Decision on Header `Resources` dropdown + official logo/favicon | **Ready after Phase 0 approval** (CSS/contrast/404 can proceed immediately) |
| **Phase 3** | Phases 1 & 2 | Verified product screenshots/videos (optional for layout, required for final media) | Blocked on Phases 1–2 |
| **Phase 4** | Phases 1 & 2 | 43-module inventory from Phase 1 | Blocked on Phase 1 |
| **Phase 5** | Phase 2 | Verified AI security/privacy copy | Ready after Phase 2 |
| **Phase 6** | Phases 1 & 2 | Approved INR pricing tiers & ERP comparison points | Blocked on pricing input |
| **Phase 7** | Phase 2 | Demo API/CRM webhook, Auth portal URL, Registered Office, Helpline, App Store URLs | Blocked on backend/business inputs |
| **Phase 8** | Phases 3–7 *(strictly last content phase)* | Final legal policies, docs, articles, case studies, changelog | Strictly after Phases 3–7 |
| **Phase 9** | Phases 1–8 complete | Chrome remote debugging enabled for live `1440px`/`768px`/`375px` & Lighthouse audit | Final gate |
