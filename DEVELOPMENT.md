# Technical Development Guide

This document outlines the technical architecture, conventions, and best practices for the Sapi Lending ESC project.

---

## 🧱 Architecture Overview

### Frontend — Next.js (App Router)

*   **Framework:** Next.js 14+ (App Router)
*   **Rendering:** Hybrid approach using SSG, SSR, and ISR where appropriate.
*   **Styling:** Tailwind CSS (mobile-first).
*   **Animations:** Framer Motion for performance-focused animations.
*   **Icons:** `lucide-react` for tree-shakable icons.
*   **Images:** `next/image` is mandatory for performance and optimization.

The frontend is fully decoupled, consuming data exclusively via a GraphQL API.

### CMS — Headless WordPress

*   **Mode:** Headless-only. The WordPress theme layer is not used.
*   **API:** WPGraphQL plugin provides the `POST /graphql` endpoint.
*   **Content Modeling:** Advanced Custom Fields (ACF) is used for creating structured content fields.

---

## 📡 Data Fetching (WPGraphQL)

### Centralized API Layer

All GraphQL requests are handled by a centralized fetch function to ensure consistency and easy maintenance.

*   **Location:** `/src/lib/api.ts`
*   **Function:** `fetchAPI(query, variables)`

### Typing & Data Structures

*   **Centralized Types:** All shared data structures are typed in `/src/lib/types.ts`.
*   **Rule:** Avoid `any`. Always prefer explicit, shared types (e.g., `Post`, `Page`, `SeoData`).

---

## 📬 Form Handling

*   **Implementation:** Forms are built as controlled components in React.
*   **Submission:** Handled by a dedicated Next.js API Route: `POST /api/submit-form`.
*   **Validation:** Client-side validation logic is located in `/utils/validation.ts`. Server-side validation occurs within the API route.
*   **Data Flow:** On submission, an email is sent via authenticated SMTP. **No lead data is persisted in a database** as per the project's scope.

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory for local development. Use `.env.example` as a template.

```env
# .env.local
WP_API_URL=https://example.com/graphql
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-app-password
Rule: The .env.local file must never be committed to version control.
🚀 Build & Deployment
Local Build: Run npm run build to generate a production-ready build.
Hosting:
Frontend (Next.js ): Deployed on Vercel with automatic CI/CD from the main branch.
CMS (WordPress): Hosted on a separate, managed WordPress environment.
SSL: Enforced on all environments.
✅ Conventions & Best Practices
Linting: ESLint is configured and enforced. Run npm run lint to check for issues.
Commit Messages: Follow the Conventional Commits specification (e.g., feat:, fix:, docs:, refactor:).
Component Structure: Business logic should be handled in hooks or parent components, not directly within simple UI components (/components/ui).
🗺️ Technical Roadmap (Potential Future Work)
Lead Persistence: Implement a database (e.g., PostgreSQL, MongoDB) for lead storage.
Admin Dashboard: Create an internal dashboard for managing leads.
Authentication: Add an admin login layer for protected routes/dashboard.
CRM Integration: Connect form submissions to a third-party CRM (e.g., HubSpot, Salesforce).





