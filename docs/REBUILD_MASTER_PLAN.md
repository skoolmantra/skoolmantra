# SkoolMantra — Complete Website Rebuild Master Plan

- **Repository:** `/Users/saurabhmishra/Desktop/skoolmantra`
- **Reference Experience:** `https://inkwelly.com/`
- **Positioning:** *SkoolMantra — The Complete OS for Schools.* An all-in-one, AI-powered school management platform built for Indian schools.
- **Backup Created (Verified):** `_backup/pre-rebuild-src-2026-12-06.tar.gz` (complete archive of current `src/` before any replacement).
- **Preserved Intact:** `.git`, `package.json`, `pnpm-lock.yaml`, `next.config.ts`, `tsconfig.json`, `docs/` (all 7 audit & planning documents).

---

## 1. Key Architectural & Product Decisions to Confirm Before Phase 2

1. **Main Navigation Structure:**
   - Per your instruction, `Demo` will be removed from the main navigation bar unless you explicitly request keeping it.
   - Proposed Header: `Logo` | `Modules`, `AI`, `Pricing`, `Apps`, `Resources` (interactive dropdown) | `Sign In` (black pill CTA).
2. **43-Module Inventory:**
   - `SkoolMantra — Modules Architecture` is not yet present in this repository (`docs/PHASE_1A_MODULE_RECONCILIATION.md`).
   - Phase 4 will build a clean, scalable 43-module directory + detail-page system ready to ingest the official 43-module list without inventing module names.
3. **Honest Forms & Integrations:**
   - Forms (`/demo`, `/contact`, `/signin`) will use clear client-side validation and honest submission messaging (no fake CRM claims) until backend endpoints are connected.

---

## 2. 9-Phase Rebuild Execution Sequence

| Phase | Scope | Verification Gate |
| :--- | :--- | :--- |
| **Phase 1** | **Inspection, Backup & Rebuild Plan** *(Current — Complete)* | `_backup/pre-rebuild-src-2026-12-06.tar.gz` verified; `tsc --noEmit` 0 errors. |
| **Phase 2** | **Global Design System, Header, Navigation & Footer** — Clean light-mode tokens, `#0F766E` WCAG AA teal accents, Mukta/Geist typography, accessible Header + `Resources` dropdown + mobile drawer, 5-column Footer, Floating AI Bar, Mobile Bottom Bar, branded `not-found.tsx`. | `tsc --noEmit`, `next build`, keyboard/ARIA dropdown & mobile drawer checks. |
| **Phase 3** | **Complete Homepage (`/`)** — Full Inkwelly-depth storytelling: Hero + product visual, Finance/Core Operations interactive showcase, AI Assistant spotlight, Modules ecosystem preview, Indian Boards & School Types, inline Demo section, Closing CTA. | Desktop `1440px` / Tablet `768px` / Mobile `375px` visual & overflow check. |
| **Phase 4** | **Modules Directory & Detail Pages (`/modules`, `/modules/[slug]`, `/school-os`)** — Category filters, search, rich module cards, and full detail pages with capabilities, workflows, FAQs, and related modules (43-module ready). | All module links verified; zero 404s. |
| **Phase 5** | **AI Page & AI Experience (`/ai`)** — Hero, 9-card AI Capabilities grid, Interactive *"Ask. Review. Done."* workflows, AI Security & Privacy, AI FAQs, Closing CTA. | Tab/accordion interactions + WCAG AA contrast check. |
| **Phase 6** | **Pricing, Comparison & Solutions (`/pricing`, `/compare`, `/compare-school-erp`, `/why-skoolmantra`, `/switch`, `/by-school-board`, `/by-school-type`)** — Transparent tier cards, feature comparison matrix, board & school-type solution layouts, FAQs. | Table responsiveness at `375px` + zero overflow. |
| **Phase 7** | **Company & Conversion Pages (`/about`, `/story`, `/careers`, `/contact`, `/partners`, `/apps`, `/integrations`, `/demo`, `/signin`)** — Full storytelling layouts and honest validated forms. | Form validation & route verification. |
| **Phase 8** | **Resources, Support & Legal *(Strictly Last)*** — `/faqs`, `/changelog`, `/whats-new`, `/docs`, `/guides`, `/articles`, `/case-studies`, `/learn`, `/help`, `/support`, `/support/chat`, `/technical-support`, `/report`, `/privacy`, `/cookies`, `/security`, `/terms`, `/refunds`. | Complete internal link audit (zero 404s). |
| **Phase 9** | **Production Readiness & Final QA Audit** — Live Chrome audit across `1440px`/`768px`/`375px`, Lighthouse >= 95, console/network zero errors, `next build` clean pass, `docs/MASTER_AUDIT_TRACKER.md` updated. | Full sign-off report. |

---

## 3. Approval Required to Proceed
Please confirm:
1. Approval of this 9-phase rebuild plan and Header navigation (`Demo` removed from top nav, `Resources` dropdown added).
2. Ready to begin **Phase 2 — Global Design System, Header, Navigation & Footer**.
