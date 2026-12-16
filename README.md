# Kavya Labs — Grounded AI Workflow Infrastructure

**Built in Bengaluru, India**

- **Live Production URLs:**
  - https://kavya-labs-sand.vercel.app
  - https://kavya-labs-4ogi.vercel.app
- **GitHub Repository:** https://github.com/Hariths-bliAst/kavya-labs

Kavya Labs helps fast-moving teams deploy grounded AI copilots across internal docs, customer tickets, and operational data—with inline source citations, deterministic policy guardrails, and sub-second latency.

---

## Completed Deliverables

| Deliverable | Scope | Status |
| :--- | :--- | :--- |
| **Public Landing Page** | Sticky Navbar, Hero + interactive 3-tab workflow switcher, client-validated Early-Access waitlist capture, 6-card Features grid, Security panel, 3-step How It Works flow, Footer + accessible Legal modals | **Completed** |
| **Google OAuth & Database Auth** | NextAuth v4 (`PrismaAdapter`) + Google OAuth backed by Prisma & Neon PostgreSQL, custom `/login` page, session-aware `Navbar`, and protected `/dashboard` workspace | **Completed** |

---

## Key Architecture & Implementation Notes

| Area | Implementation |
| :--- | :--- |
| **Product Positioning** | Grounded AI workflow automation platform for teams, built in Bengaluru, India (`Kavya Labs`). |
| **Waitlist CTA Behavior** | Interactive early-access waitlist email capture on the Hero with strict client-side validation (empty + format checks), loading state, confirmation banner, and reset action. |
| **Authentication Architecture** | NextAuth v4 (`PrismaAdapter`) + Google OAuth backed by Neon PostgreSQL; exposes `session.user.id` and `session.user.role` on authenticated sessions. |
| **Protected Workspace (`/dashboard`)** | Server-side `force-dynamic` session check redirects unauthenticated visitors to `/login?callbackUrl=/dashboard` and displays signed-in profile info and workspace links. |
| **Server-Side Env & URL Safety** | `lib/authOptions.js` evaluates env readiness strictly on the server (`isGoogleConfigured` boolean prop), and `lib/siteUrl.js` safely parses `NEXTAUTH_URL` for `metadataBase`, `robots.txt`, and `sitemap.xml`. |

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
│   │   └── route.js         # NextAuth GET/POST route handlers
│   ├── dashboard/
│   │   └── page.js          # Protected user workspace route
│   ├── login/
│   │   └── page.js          # Custom Google OAuth sign-in route
│   ├── globals.css          # Tailwind CSS v4 import, font theme tokens, hero grid utility
│   ├── icon.svg             # App favicon
│   ├── layout.js            # Google Fonts, metadataBase/SEO, and SessionProvider wrapper
│   ├── page.js              # Public landing page composition
│   ├── robots.js            # Search crawler rules
│   └── sitemap.js           # XML sitemap generator
├── components/
│   ├── AuthProvider.jsx     # Client SessionProvider wrapper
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
│   ├── prisma.js            # Reusable PrismaClient singleton for Neon serverless PostgreSQL
│   └── siteUrl.js           # Resilient URL resolver for metadataBase, robots, and sitemap
├── prisma/
│   └── schema.prisma        # NextAuth Account, Session, User (role, createdAt), VerificationToken
├── .env.example             # Required environment variable template
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs          # Image remotePatterns for lh3.googleusercontent.com
├── package.json
├── postcss.config.mjs
└── README.md
```

---

## Environment Variables & Google OAuth Setup

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Configure these five variables in `.env.local` (and in **Vercel Project Settings → Environment Variables** for Production):

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | Neon PostgreSQL pooled connection string (`?sslmode=require`). |
| `NEXTAUTH_URL` | `http://localhost:3000` locally, or your production Vercel URL (`https://kavya-labs-sand.vercel.app`). |
| `NEXTAUTH_SECRET` | Random secret generated via `openssl rand -base64 32`. |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 Client ID from Google Cloud Console. |
| `GOOGLE_CLIENT_SECRET` | OAuth 2.0 Client Secret from Google Cloud Console. |

In **Google Cloud Console → APIs & Services → Credentials → OAuth 2.0 Client ID**, add these **Authorized redirect URIs**:
- `http://localhost:3000/api/auth/callback/google`
- `https://kavya-labs-sand.vercel.app/api/auth/callback/google`
- `https://kavya-labs-4ogi.vercel.app/api/auth/callback/google`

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
