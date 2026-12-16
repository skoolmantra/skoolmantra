# SkoolMantra — Placeholder & Backend Integration Tracker

Classification of all business information, assets, and integrations across the codebase.

---

## 1. Verified & Ready to Publish (Already Implemented)
- **Brand Name:** SkoolMantra
- **Brand Tagline:** *"School management software, made in India. All-in-one and AI-powered — built for the way Indian schools actually work."*
- **Brand Statement:** *"Made in India. For the world."*
- **Official Support Email:** `hello@skoolmantra.com`
- **Copyright:** `© 2026 SkoolMantra. All rights reserved.`
- **Header Navigation:** `Modules` (`/modules`), `AI` (`/ai`), `Pricing` (`/pricing`), `Apps` (`/apps`), `Demo` (`/demo`), `Sign In` (`/signin`).
- **Footer Structure:** Exactly 5 headings (`Company`, `Software & Products`, `Resources`, `Support`, `Legal`) and 29 direct links.
- **Approved Copy:** Modules Hero copy, AI Hero copy, and 9 AI Capability topics (`One AI. Your Entire School.`).

---

## 2. Waiting for Backend Integration
| Item | File / Route | Current State | Target Phase |
| :--- | :--- | :--- | :--- |
| Demo Booking Submission | `src/app/demo/page.tsx` | Client-side validation & confirmation UI only | Phase 7 |
| School Portal Sign In | `src/app/signin/page.tsx` | Client-side UI only; no auth/SSO handoff | Phase 7 |
| Live AI Chat (Optional) | `src/components/layout/FloatingAiBar.tsx` | Quick-prompt navigation popover to `/ai` & `/demo` | Phase 5 / Future |
| Live Support Chat | `src/app/[...slug]/page.tsx` (`/support/chat`) | Informational support page directing to `hello@skoolmantra.com` | Phase 8 / Future |

---

## 3. Waiting for External Publication or Verification
| Item | File / Route | Current Placeholder | Target Phase |
| :--- | :--- | :--- | :--- |
| Registered Office Address | `src/config/footer.ts` | `"Registered Office: Configuration pending"` | Phase 7 |
| Official Helpline / WhatsApp | `src/config/footer.ts`, `MobileBottomBar.tsx` | `"Helpline: Verification pending"` | Phase 7 |
| Social Media URLs | `src/config/footer.ts` | Configurable placeholder handles (`@skoolmantra`) | Phase 7 |
| Google Play & App Store URLs | `src/config/footer.ts`, `Footer.tsx`, `/apps` | `googlePlayUrl: null`, `appStoreUrl: null` | Phase 7 |

---

## 4. Not Yet Available in Project
| Item | Affected Routes | Target Phase |
| :--- | :--- | :--- |
| Approved 43-Module Inventory (25 remaining) | `/modules`, `/modules/[slug]` | **Phase 1** |
| Official INR Pricing Tiers & Feature Matrix | `/pricing` | Phase 6 |
| Official SkoolMantra Brand Assets (SVG logo, favicon, OG image) | Global (`public/`) | Phase 2 |
| Real Product Screenshots & Demo Videos | `/`, `/ai`, `/modules`, `/modules/[slug]` | Phases 3–5 |
| Complete Legal Policies (Privacy, Terms, Cookies, Refunds) | `/privacy`, `/terms`, `/cookies`, `/refunds` | Phase 8 |
| Verified Case Studies, Articles, Guides & Release Notes | `/case-studies`, `/articles`, `/guides`, `/changelog` | Phase 8 |
