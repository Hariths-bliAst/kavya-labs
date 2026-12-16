# Kavya Labs — Grounded AI Workflow Infrastructure

**Built in Bengaluru, India · Investor Demo Build (Week 1 of 3)**

Kavya Labs helps fast-moving teams deploy grounded AI copilots across internal docs, customer tickets, and operational data—with inline source citations, deterministic policy guardrails, and sub-second latency.

---

## 3-Week Milestone Tracker

| Milestone | Scope | Status |
| :--- | :--- | :--- |
| **Week 1** | Public landing page (Navbar, Hero + interactive workflow switcher, Early-Access waitlist capture, Features, Security panel, How It Works, Footer + Legal modals) | **Completed** |
| **Week 2** | User authentication with `next-auth` + Google OAuth, session handling, and protected routes | Planned |
| **Week 3** | Admin dashboard (`/admin`) with user management, waitlist persistence, and usage analytics | Planned |

> **Milestone Isolation Guarantee:** Week 1 deliberately excludes `next-auth`, Google OAuth, login/signup forms, database persistence, and `/admin` routes so every milestone stays cleanly scoped. Adding Week 2 (`app/api/auth/[...nextauth]/route.js`, `app/login/page.js`) and Week 3 (`app/admin/page.js`) requires **zero refactoring** of Week 1 components.

---

## Week 1 Scope & Assumptions

Because the initial client brief specified *"Week 1: landing page (Hero, features, footer); Week 2: NextAuth + Google OAuth; Week 3: Admin dashboard; Investor demo in 3 weeks,"* the following BRD decisions were documented and enforced for Week 1:

| Area | Week 1 Decision & Rationale |
| :--- | :--- |
| **Product Positioning** | Grounded AI workflow automation platform for teams, built in Bengaluru, India (`Kavya Labs`). |
| **Primary CTA Behavior** | Interactive early-access waitlist email capture on the Hero with strict client-side validation (empty + format checks), loading state, confirmation banner, and reset action; ready to wire to a database/API route in Week 2–3. |
| **Navbar Auth Placeholder** | Renders a disabled `Sign In` pill labeled **`Coming Week 2`** with a status tooltip rather than a broken link or premature login form. |
| **Language & Viewport Support** | English copy, responsive mobile-first layout verified across `375px` and `1440px` viewports with zero horizontal overflow. |
| **Zero Dead Links (`404` Prevention)** | All navigation and footer links either smooth-scroll to verified section anchors (`#features`, `#how-it-works`, `#security`, `#investor-demo`, `#contact`) or open an accessible Legal modal (`Privacy Policy`, `Terms of Service`) dismissible via `Escape`, backdrop click, or close button. |
| **Explicitly Out of Scope (Week 1)** | User login/signup screens, `next-auth` / Google OAuth logic, database schemas/migrations, and admin dashboard analytics (strictly reserved for Weeks 2 & 3). |

---

## How to Update Copy & Branding

All marketing copy, metrics, navigation links, workflow preview tabs, feature cards, security pillars, and legal modal text live in **one centralized file**:

- [`data/landingData.js`](./data/landingData.js)

Non-technical founders and reviewers can update headlines, waitlist messages, sample workflows, or contact details in `data/landingData.js` without editing any JSX or component layout code.

---

## Folder Structure

```text
kavya-labs/
├── app/
│   ├── globals.css          # Tailwind CSS v4 import, font theme tokens, hero grid utility
│   ├── layout.js            # Google Fonts (Inter + JetBrains Mono) & SEO/OpenGraph metadata
│   └── page.js              # Public landing page composition (Week 1)
├── components/
│   ├── BrandLogo.jsx        # Custom geometric SVG logo mark + wordmark
│   ├── Navbar.jsx           # Sticky header, smooth-scroll links, Week 2 Sign In pill, Escape-ready mobile drawer
│   ├── Hero.jsx             # Positioning, validated waitlist form, interactive 3-tab Kavya Engine preview
│   ├── Features.jsx         # 6-card capability grid + Security & Governance panel (#security)
│   ├── HowItWorks.jsx       # 3-step execution flow + bottom investor-demo CTA banner
│   └── Footer.jsx           # Multi-column footer + accessible Privacy/Terms modal
├── data/
│   └── landingData.js       # Single source of truth for all Week 1 copy & metrics
├── .env.example             # Documented placeholders for Week 2 (NextAuth) & Week 3 (Database)
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.mjs
└── README.md
```

---

## Local Setup & Verification

### Prerequisites
- Node.js `18.18+` or `20+`
- `npm`

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. No `.env` file is required for Week 1.

### 3. Lint & Production Build Check
```bash
npm run lint
npm run build
```

---

## GitHub & Vercel Deployment

### Push to GitHub
```bash
git remote add origin https://github.com/<your-username>/kavya-labs.git
git push -u origin main
```

### Deploy on Vercel
1. Import the `kavya-labs` GitHub repository in the [Vercel Dashboard](https://vercel.com/new) (or deploy directly with the Vercel CLI: `vercel --prod`).
2. Keep **Framework Preset** as **Next.js** (no environment variables needed for Week 1).
3. In Week 2, configure `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET` in Vercel Project Settings → Environment Variables (see `.env.example`).
