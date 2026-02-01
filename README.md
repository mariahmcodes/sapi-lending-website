# Sapi Lending ESC - Corporate Financial Website

This project represents my first full-scale, production-ready website, built from the ground up. It was developed for an international client, which meant **all stakeholder communication, from initial requirements to final handoff, was conducted in English.**

The primary technical challenge was foundational: I managed everything from local development with Next.js and TypeScript to understanding domain configuration and deployment for the first time. The goal was to deliver a high-performance and secure site for a regulated financial company, requiring a deep dive into headless architecture, data validation, and accessibility (WCAG 2.1).

This project is a testament to perseverance, effective cross-cultural communication, and rapid, hands-on learning.

**Live Site:** [**https://sapilending.com**](https://sapilending.com )

---

## Tech Stack

| Category      | Technology                                                                                                                                                                                                                                                           |
| :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Frontend**  | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js ) ![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black ) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss ) |
| **Backend**   | ![WordPress](https://img.shields.io/badge/WordPress-21759B?style=flat&logo=wordpress ) ![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=flat&logo=graphql )                                                                                                   |
| **Animation** | ![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat&logo=framer )                                                                                                                                                                             |
| **Infra**     | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel ) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github )                                                                                                                  |

---

## Key Features & Implemented Solutions

*   **Client-Managed Content:** I implemented a headless architecture with WordPress, giving the client full autonomy to edit pages without developer intervention.
*   **Interactive Credit Simulator:** Built a client-side simulator with React state management. The calculations are based on fixed market-rate parameters, providing instant feedback to the user.
*   **Secure & Reliable Form Handling:** All forms are processed via a custom Next.js API Route. To ensure reliability and solve WordPress SMTP issues, submissions are handled by **Resend**, sending data directly to the client's inbox.
*   **Robust Server-Side Validation:** The API route enforces strict data validation for Brazilian-specific fields (like CNPJ/CPF), phone numbers, and monetary values before processing any submission.
*   **Performance Optimized:** The site uses a hybrid rendering model (SSG/SSR) to ensure fast load times, which is critical for user retention and SEO.
*   **Accessibility Compliant:** Built with semantic HTML and full keyboard navigability to meet WCAG 2.1 AA standards.

---

## Screenshots

### 1. Full Homepage
*A single hero image wouldn't capture the site's essence. This full-page view was crucial to showcase the entire user journey, including the varied sections, card components, CTAs, and the footer.*
![Full Homepage](docs/screenshots/1-homepage-full.png)

### 2. Interactive Credit Simulator
*I made sure to capture the simulator *after* interaction. An empty form doesn't prove anything; a calculated result shows the feature works and delivers value.*
![Credit Simulator](docs/screenshots/2-credit-simulator-interactive.png)

### 3. Secure Contact Form
*The main conversion point, highlighting the custom server-side validation and LGPD compliance in action.*
![Contact Form](docs/screenshots/4-contact-form-conversion.png)

### 4. Headless CMS Editor (WordPress)
*Proof of client autonomy. This shows the WordPress backend where the client can manage all page content independently.*
![WordPress Editor](docs/screenshots/5-cms-wordpress-editor.png)

---

## Running Locally

1.  **Clone the repository:**
    ```bash
    git clone git@github.com:your-username/sapi-lending-esc.git
    cd sapi-lending-esc
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env.local` file** from the `.env.example` template and add your credentials:
    ```env
    WP_API_URL=https://sapilending.com/graphql
    SMTP_HOST=smtp.example.com
    SMTP_PORT=587
    SMTP_USER=your-email@example.com
    SMTP_PASS=your-app-password
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The site will be available at `http://localhost:3000`.

---

## License

MIT © 2025 — Sapi Lending ESC, Ltd.