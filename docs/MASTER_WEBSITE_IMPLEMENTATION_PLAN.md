# SkoolMantra — Master Website Implementation Plan

- **Project:** SkoolMantra Marketing Website (`/Users/saurabhmishra/Desktop/skoolmantra`)
- **Reference Experience:** `https://inkwelly.com/`
- **Tech Stack (Verified):** Next.js `16.4.6` (App Router), React `19.3.0`, TypeScript `^5` (`strict: true`), Tailwind CSS `4.3.3`, `motion` `14.14.0`, `lucide-react` `1.83.0`, `clsx`, `tailwind-merge`, `pnpm@11.13.0`.
- **Current Baseline (Verified):** 51 active routes (9 dedicated static pages, 18 dynamic `/modules/[slug]` pages, 24 catch-all `/[...slug]` pages), 0 TypeScript errors, 0 broken internal links.

---

## Approved 10-Phase Development Sequence

| Phase | Name | Scope & Primary Objective | Key Deliverables |
| :--- | :--- | :--- | :--- |
| **Phase 0** | **Audit Consolidation & Codebase Freeze** | Inspect codebase, consolidate all 5 audits, establish verified baseline without modifying code. | 6 master docs in `docs/` (`MASTER_WEBSITE_IMPLEMENTATION_PLAN.md`, `MASTER_AUDIT_TRACKER.md`, `ROUTE_AND_PAGE_INVENTORY.md`, `MODULE_COVERAGE_BASELINE.md`, `PLACEHOLDER_AND_INTEGRATION_TRACKER.md`, `PHASE_DEPENDENCIES.md`). |
| **Phase 1** | **Product Data & 43-Module Master Structure** | Ingest the approved 43-module SkoolMantra inventory (names, categories, descriptions, workflows) into `src/config/modules-data.ts`. | Complete 43-module typed registry (closing the 25-module gap). |
| **Phase 2** | **Global Design & Navigation Parity** | Resolve `globals.css` dark-mode mismatch, standardize `#0F766E` WCAG AA teal tokens, decide on Header `Resources` dropdown, add custom `not-found.tsx`, clean unused starter SVGs. | Unified light-mode tokens, WCAG AA parity, branded 404, clean `public/`. |
| **Phase 3** | **Homepage Complete Experience (`/`)** | Expand `/` to full Inkwelly storytelling parity: Hero with real product visuals, interactive multi-pillar showcase, AI spotlight, module preview, board/school-type section, and embedded demo booking block. | Production-grade `/` with verified product visuals & inline demo form. |
| **Phase 4** | **Complete Modules Ecosystem (`/modules`, `/modules/[slug]`)** | Upgrade `ModulesDirectory` with icons/search/filters across all 43 modules; enrich `/modules/[slug]` with module visuals, FAQs, and related-module cross-links. | Full 43-module directory + 43 rich detail pages. |
| **Phase 5** | **AI Page & AI Experience (`/ai`)** | Add AI Security & Data Privacy deep-dive, AI-specific FAQ accordion, and refine `FloatingAiBar` / `AiHero` contrast (`#0F766E`). | Complete `/ai` parity with verified product visuals. |
| **Phase 6** | **Pricing, Compare & Solutions (`/pricing`, `/compare`)** | Integrate approved INR pricing tiers + full plan-by-plan comparison matrix on `/pricing`; expand `/compare` with interactive board/school-type tabs and ERP comparison matrix. | Finalized `/pricing` and `/compare` conversion pages. |
| **Phase 7** | **Company & Conversion Pages (`/demo`, `/apps`, `/signin`, `/about`, `/story`, `/careers`, `/partners`, `/contact`)** | Wire `/demo` form to backend/CRM, connect `/signin` to production school auth portal, integrate official Play Store / App Store badges on `/apps` & Footer, enrich Company pages. | Live conversion forms, auth handoff, and verified Company pages. |
| **Phase 8** | **Resources, Support & Legal** | Populate `/faqs`, `/changelog`, `/docs`, `/guides`, `/articles`, `/case-studies`, `/learn`, `/help`, `/support`, `/support/chat`, `/technical-support`, `/report`, and full legal copy (`/privacy`, `/cookies`, `/security`, `/terms`, `/refunds`). *(Strictly last content-development phase.)* | Complete editorial, support, and legally reviewed pages. |
| **Phase 9** | **Production Readiness & Final Audit** | Live Chrome audit at `1440px` / `768px` / `375px`, Lighthouse 95+ across all categories, WCAG AA verification, SEO/OG metadata, `next build` verification. | Sign-off report & production deployment readiness. |

---

## Cross-References
- Task-level tracking: [`docs/MASTER_AUDIT_TRACKER.md`](./MASTER_AUDIT_TRACKER.md)
- Complete route & asset inventory: [`docs/ROUTE_AND_PAGE_INVENTORY.md`](./ROUTE_AND_PAGE_INVENTORY.md)
- 43-module baseline: [`docs/MODULE_COVERAGE_BASELINE.md`](./MODULE_COVERAGE_BASELINE.md)
- Placeholders & backend dependencies: [`docs/PLACEHOLDER_AND_INTEGRATION_TRACKER.md`](./PLACEHOLDER_AND_INTEGRATION_TRACKER.md)
- Phase gating & dependencies: [`docs/PHASE_DEPENDENCIES.md`](./PHASE_DEPENDENCIES.md)
