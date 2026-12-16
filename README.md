# Kavya Labs — Grounded AI Workflow Infrastructure

**Built in Bengaluru, India · Investor Demo Build (Week 2 of 3)**

- **Live Deployment:** https://kavya-labs-sand.vercel.app
- **GitHub Repository:** https://github.com/Hariths-bliAst/kavya-labs

Kavya Labs helps fast-moving teams deploy grounded AI copilots across internal docs, customer tickets, and operational data—with inline source citations, deterministic policy guardrails, and sub-second latency.

---

## 3-Week Milestone Tracker

| Milestone | Scope | Status |
| :--- | :--- | :--- |
| **Week 1** | Public landing page (Navbar, Hero + interactive workflow switcher, Early-Access waitlist capture, Features, Security panel, How It Works, Footer + Legal modals) | **Completed** |
| **Week 2** | User authentication with `next-auth` (v4) + Google OAuth, Prisma + Neon PostgreSQL persistence, `/login`, session-aware `Navbar`, and protected `/dashboard` | **Completed** |
| **Week 3** | Admin dashboard (`/admin`) with user management, role controls, and sign-up analytics | Planned |

> **Milestone Isolation:** Week 2 adds authentication (`app/api/auth/[...nextauth]/route.js`, `app/login/page.js`, `app/dashboard/page.js`) and extends the Prisma `User` model (`role`, `createdAt`) without building Week 3 `/admin` views prematurely and without refactoring Week 1 marketing sections.

---

## Week 1 & Week 2 Scope Decisions

| Area | Decision & Rationale |
| :--- | :--- |
| **Product Positioning** | Grounded AI workflow automation platform for teams, built in Bengaluru, India (`Kavya Labs`). |
| **Primary CTA Behavior** | Interactive early-access waitlist email capture on the Hero with strict client-side validation (empty + format checks), loading state, confirmation banner, and reset action. |
| **Authentication Architecture** | NextAuth v4 (`PrismaAdapter`) + Google OAuth backed by Neon PostgreSQL; exposes `session.user.id` and `session.user.role` for protected routes and Week 3 admin analytics. |
| **Protected Workspace (`/dashboard`)** | Server-side session check redirects unauthenticated visitors to `/login?callbackUrl=/dashboard` and displays signed-in profile info plus a clean Week 3 workspace placeholder. |
| **Graceful Unconfigured Mode** | Unauthenticated pages (`/`, `/login`, `/dashboard` redirect) and `prisma generate && next build` run cleanly even before `DATABASE_URL` or Google OAuth secrets are provisioned, showing clear setup guidance on `/login`. |
| **Explicitly Out of Scope (Until Week 3)** | `/admin` user management tables, role mutation endpoints, and sign-up analytics charts. |

---

## How to Update Copy & Branding

All landing page copy, metrics, navigation links, workflow preview tabs, feature cards, security pillars, and legal modal text live in **one centralized file**:

- [`data/landingData.js`](./data/landingData.js)

Non-technical founders and reviewers can update headlines, waitlist messages, sample workflows, or contact details in `data/landingData.js` without editing any JSX or component layout code.

---

## Folder Structure

```text
kavya-labs/
├── app/
│   ├── api/auth/[...nextauth]/
│   │   └── route.js         # NextAuth GET/POST route handlers (Week 2)
│   ├── dashboard/
│   │   └── page.js          # Protected user workspace route (Week 2)
│   ├── login/
│   │   └── page.js          # Custom Google OAuth sign-in route (Week 2)
│   ├── globals.css          # Tailwind CSS v4 import, font theme tokens, hero grid utility
│   ├── icon.svg             # App favicon
│   ├── layout.js            # Google Fonts, metadataBase/SEO, and SessionProvider wrapper
│   ├── page.js              # Public landing page composition (Week 1)
│   ├── robots.js            # Search crawler rules
│   └── sitemap.js           # XML sitemap generator
├── components/
│   ├── AuthProvider.jsx     # Client SessionProvider wrapper (Week 2)
│   ├── BrandLogo.jsx        # Custom geometric SVG logo mark + wordmark
│   ├── Features.jsx         # 6-card capability grid + Security & Governance panel (#security)
│   ├── Footer.jsx           # Multi-column footer + accessible Privacy/Terms modal
│   ├── Hero.jsx             # Positioning, validated waitlist form, interactive 3-tab Kavya Engine preview
│   ├── HowItWorks.jsx       # 3-step execution flow + bottom investor-demo CTA banner
│   ├── LoginCard.jsx        # Google OAuth sign-in UI with error & config state handling
│   ├── Navbar.jsx           # Sticky header, smooth-scroll links, session-aware Sign In / Dashboard / Sign Out
│   └── SignOutButton.jsx    # Client sign-out button for /dashboard
├── data/
│   └── landingData.js       # Single source of truth for all landing page copy & metrics
├── lib/
│   ├── authOptions.js       # NextAuth options, session callbacks, and safe session helpers
│   └── prisma.js            # Reusable PrismaClient singleton for Neon serverless PostgreSQL
├── prisma/
│   └── schema.prisma        # NextAuth Account, Session, User (role, createdAt), VerificationToken
├── .env.example             # Required Week 2 environment variable template
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs          # Image remotePatterns for lh3.googleusercontent.com
├── package.json
├── postcss.config.mjs
└── README.md
```

---

## Week 2 Environment Variables & Google OAuth Setup

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Configure these five variables in `.env.local` (and in **Vercel Project Settings → Environment Variables** for Production):

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | Neon PostgreSQL pooled connection string (`?sslmode=require`). |
| `NEXTAUTH_URL` | `http://localhost:3000` locally, or `https://kavya-labs-sand.vercel.app` in production. |
| `NEXTAUTH_SECRET` | Random secret generated via `openssl rand -base64 32`. |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 Client ID from Google Cloud Console. |
| `GOOGLE_CLIENT_SECRET` | OAuth 2.0 Client Secret from Google Cloud Console. |

In **Google Cloud Console → APIs & Services → Credentials → OAuth 2.0 Client ID**, add these **Authorized redirect URIs**:
- `http://localhost:3000/api/auth/callback/google`
- `https://kavya-labs-sand.vercel.app/api/auth/callback/google`

---

## Local Setup & Verification

### 1. Install Dependencies
```bash
npm install
```

### 2. Push Prisma Schema to Neon PostgreSQL
```bash
npx prisma db push
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Lint & Production Build Check
```bash
npm run lint
npm run build
```

---

## GitHub & Vercel Deployment

```bash
git push origin main
```

Deploy on Vercel with **Framework Preset: Next.js**. The build script automatically runs `prisma generate && next build`.
