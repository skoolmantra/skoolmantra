# SkoolMantra — Route, Component & Asset Inventory

*Codebase-verified snapshot as of Phase 0 Freeze (`tsc --noEmit`: 0 errors).*

---

## 1. Verified Active Route Count: **51 Routes**

| Route Category | Count | Source File | Implementation Type |
| :--- | :---: | :--- | :--- |
| Dedicated Static Pages | **9** | `src/app/{page,ai,apps,compare,demo,faqs,modules,pricing,signin}/page.tsx` | Full custom page layouts |
| Dynamic Module Detail Pages | **18** | `src/app/modules/[slug]/page.tsx` (`ALL_MODULES` in `src/config/modules-data.ts`) | Static-generated via `generateStaticParams()` |
| Generic Catch-All Pages | **24** | `src/app/[...slug]/page.tsx` (`SITE_PAGES` in `src/config/site-pages.ts`) | Static-generated via `generateStaticParams()` |
| **Total Active Routes** | **51** | — | **Zero broken internal links; zero duplicate routes** |

*(Plus Next.js built-in `/_not-found`; custom `src/app/not-found.tsx` does not exist yet.)*

### A. Dedicated Static Routes (9)
- `/` — Homepage (`HomeHero`, `HomeShowcaseSection`, `HomeAiAndCtaSection`)
- `/ai` — SkoolMantra AI (`AiHero`, `AiCapabilitiesSection`, `AiWorkflowsSection`, `AiEcosystemSection`, `AiClosingCta`)
- `/modules` — Modules Overview (`ModulesHero`, `ModulesDirectory`)
- `/pricing` — Pricing + FAQ Accordion
- `/demo` — Interactive Demo Booking Form
- `/apps` — Mobile Apps Overview
- `/signin` — Portal Sign In UI
- `/compare` — Compare Hub (5 sections: ERP, Why SkoolMantra, Switch, By Board, By School Type)
- `/faqs` — Searchable FAQ Accordion

### B. Dynamic Module Detail Routes (18)
`/modules/timetable`, `/modules/attendance`, `/modules/examinations`, `/modules/homework`, `/modules/curriculum`, `/modules/academic-analytics`, `/modules/admissions`, `/modules/student-information`, `/modules/communication`, `/modules/certificates`, `/modules/staff-attendance`, `/modules/transport`, `/modules/fees-accounts`, `/modules/payroll`, `/modules/library`, `/modules/inventory`, `/modules/access-control`, `/modules/skoolmantra-ai`.

### C. Generic Catch-All Routes (24)
- **Company (5):** `/about`, `/story`, `/careers`, `/partners`, `/contact`
- **Products (3):** `/school-os`, `/integrations`, `/whats-new`
- **Resources (6):** `/changelog`, `/docs`, `/guides`, `/articles`, `/case-studies`, `/learn`
- **Support (5):** `/help`, `/support`, `/support/chat`, `/technical-support`, `/report`
- **Legal (5):** `/privacy`, `/cookies`, `/security`, `/terms`, `/refunds`

---

## 2. Unused Components & Unused Assets (Verified)

### Unused UI / Layout Primitives
Created during the initial design foundation (`src/components/layout/` and `src/components/ui/`), exported via barrel files, but currently not imported by any page:
- `src/components/layout/Section.tsx`
- `src/components/layout/Grid.tsx`
- `src/components/layout/Flex.tsx`
- `src/components/ui/Badge.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/Card.tsx`

### Unused Starter Assets in `public/`
- `public/file.svg`
- `public/globe.svg`
- `public/next.svg`
- `public/vercel.svg`
- `public/window.svg`

*(No official SkoolMantra SVG logo, product screenshots, or Open Graph images exist in `public/` yet.)*
