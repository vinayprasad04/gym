# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Muscle Build Unisex Gym (Krishan Vihar, Delhi; owner and coach Sahil): a public marketing site plus an older, partly broken membership management system. It uses Next.js 13.5 (App Router), React 18, TypeScript (strict), Tailwind, and MongoDB through Mongoose. Prices are in ₹ and phone validation assumes Indian mobile numbers (`/^[6-9]\d{9}$/`).

## Commands

```bash
npm run dev          # dev server on http://localhost:3000
npm run build        # production build (also the closest thing to a type check)
npm run lint         # next lint
npm run seed         # scripts/seed.ts: wipes Users + Plans, seeds plans (legacy user shape, see below)
npm run seed-users   # scripts/seed-users.ts: wipes Users, seeds phone-based users (admin 9999999999 / admin123)
npm run cron-run     # scripts/cron.ts: one-off expiry reminder run
npx tsx scripts/seed-simple.ts   # like seed-users, but loads .env.local itself via dotenv
```

There is no test suite. `npm run build` must pass before pushing: Vercel deploys `main` and fails on type errors. Don't run `next build` while `next dev` is running; they share `.next` and the dev server then serves stale fonts and chunks. Scripts run through `tsx`. `seed.ts` and `seed-users.ts` do not load `.env.local` themselves, so `MONGODB_URI` must already be in the environment. `seed-simple.ts` loads it.

## Environment

Copy `env.example` to `.env.local`. These are checked when first used, not at import, so the build and the public pages work without them:
- `MONGODB_URI` (in `lib/mongodb.ts`, thrown by `connectDB()`)
- `JWT_SECRET` (in `lib/auth-utils.ts`, thrown when a token is signed or verified)

Keep it that way: Vercel builds without a `.env` file.

Also used: `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `SITE_URL` (links in emails), `SMTP_*` and `TELEGRAM_BOT_TOKEN` / `TELEGRAM_ADMIN_CHAT_ID`. Email and Telegram are optional and become no-ops when they are not configured. `.env` and `.env*.local` are gitignored. Never commit secrets.

## Layout

- `app/`: App Router pages and `app/api/**/route.ts` handlers. Path alias `@/*` maps to the repo root.
- `lib/`: `mongodb.ts` (cached global connection; call `await connectDB()` in every handler), `models/` (User, Plan, Invoice, Alert), `auth.ts` (NextAuth config), `auth-utils.ts` (custom JWT helpers), `middleware.ts` (NextAuth token guards; not Next.js middleware, and nothing imports it), `email.ts`, `telegram.ts`, `utils.ts` (formatting, `generateInvoiceId`, validators).
- `components/`: public-site components (see Public website below). `Navbar` and `PlanCard` are the older NextAuth-based components.
- `scripts/`: seeds and the cron runner.
- `types/next-auth.d.ts`: adds `id` and `role` to the session user.
- Models are registered as `mongoose.models.X || mongoose.model(...)` so they survive hot reload. Keep that pattern.

## Public website

- Pages: `/` (`components/HomeHero.tsx`), `/training`, `/achievements`, `/pricing`, `/about`, `/contact`, `/terms`. All wrap `components/Layout` (Header + Footer).
- **All gym details live in `lib/site.ts`**: name, address, phone (also used for WhatsApp), hours, monthly fee, map embed, and the `programs` array of personal-training categories. The Training page, home cards, footer and contact-form options all read from it. Empty fields are hidden on purpose; don't invent values.
- Facilities: the `facilities` array in `lib/site.ts` drives "Inside the gym" on `/about#facilities` and the chip list on the home page. List only what the gym really has.
- Achievements: `site.yearsRunning` and the `achievements` array in `lib/site.ts` drive `/achievements`. The Wall of Fame section renders only when the array has entries. Add real, confirmed results only; never invent winners, medals or counts.
- Theme: dark `ink` background, `bone` text, `blood` red accent (`tailwind.config.js`). Use `blood` (DEFAULT) for filled surfaces with white text, and `blood-light` for red text on dark backgrounds (contrast). Fonts: Anton (`font-display`, `.display`) and Inter, via CSS variables set in `app/layout.tsx`.
- Shared UI: `components/Blocks.tsx` (`PageHero`, `Marquee`, `SectionTitle`, `CtaBand`) and the `.btn-blood`, `.btn-ghost`, `.card`, `.field` and `.eyebrow` classes in `app/globals.css`.
- Motion uses framer-motion. `Reveal` fades content in on scroll, and `variant="image"` gives photos a wipe reveal. `HomeHero` and `PageHero` add parallax and headline animation. Every animation checks `useReducedMotion`. Keep that.
- Logo: `components/Emblem.tsx` (a red badge with a man and a woman lifting). The same artwork is in `app/icon.svg` (favicon) and `public/brand/` (exports). Change them together.
- Contact form: `components/ContactForm.tsx` → `POST /api/contact`. It validates, uses a honeypot field (`company`), saves an `Enquiry` (`lib/models/Enquiry.ts`), and emails `CONTACT_TO` or `SMTP_USER`. It succeeds if either the save or the email works.
- Anti-spam/security: `lib/rate-limit.ts` (in-memory per-instance limiter + `clientIp`) guards `/api/contact` (5/10 min) and `/api/users/login` (10/15 min). The contact API also has a speed trap: the form sends `elapsedMs` and posts under 3 s get a fake success. Security headers live in `next.config.js` `headers()`. No captcha by design; add Cloudflare Turnstile only if real spam appears.
- Trainers: the `trainers` array in `lib/site.ts` (Sahil, owner/head coach; Manish, trainer) drives "Meet your coaches" on `/about` and the coach section on the home page.
- SEO: `app/layout.tsx` holds the keyword metadata, Open Graph tags and a schema.org `HealthClub` JSON-LD block (address, hours, geo, founded 2015-10-10). `app/sitemap.ts` → `/sitemap.xml`, `app/robots.ts` → `/robots.txt` (member/admin pages disallowed). `site.url` in `lib/site.ts` is the public address (currently `gym.incomegrow.in`); update it if the domain changes.
- `site.trialOffer` ("One day free trial") shows in the home hero, pricing card and CtaBand; empty hides it. `openedOn` (10 Oct 2015) drives the computed `yearsRunning` and the footer "since 2015". The `credit` object is the developer's footer credit (Vinay Prasad) — keep it.
- Photos in `public/images/` are Unsplash stock placeholders until real gym photos arrive, **except** `coach-sahil.jpg` and `coach-manish.jpg`, which are real photos supplied by the owner. Don't use stock photos to claim they show the actual gym or its coaches.

## Two auth systems: read this first

The codebase is partway through a migration, and two incompatible stacks exist side by side.

**1. Current: phone + custom JWT** (`lib/auth-utils.ts`)
- `POST /api/users/login` with `{phone, password}` sets an httpOnly `auth-token` cookie (7 days). `DELETE` on the same route logs out.
- `authenticateRequest(req)` / `requireAdmin(req)` read a Bearer header or the cookie.
- Used by `/api/users/*` (register, login, list, `[id]`, stats) and the pages `/login`, `/signup`, `/auth/phone-login`, `/dashboard`, `/admin/users`.
- The User model now holds membership state directly: `planType` (`1month|3month|6month|1year`), `startDate`, `endDate` (computed in a pre-save hook), `isPaid`, `role`. Passwords are hashed in a pre-save hook. Set the plain `password` field and let the hook hash it; use `user.comparePassword()`.

**2. Legacy: NextAuth credentials (email) + Plan/Invoice flow** (`lib/auth.ts`)
- Used by `/api/auth/*`, `/api/admin/*`, `/api/invoices/*`, `/api/user/profile`, and the pages `/auth/login`, `/auth/register`, `/admin`, `/checkout/[planId]`, `/pay/confirm`, `components/Navbar`, and `components/PlanCard`.
- This flow is **broken against the current User model**. `lib/auth.ts` compares against `user.passwordHash`, and `/api/auth/register` and `scripts/seed.ts` write `passwordHash` without `password` or `planType`. The model has no `passwordHash` field and requires `password` and `planType`.
- Membership expiry in this flow lives on `Invoice.expiresAt`. The cron job (`/api/cron/run` and `scripts/cron.ts`, which duplicate the same logic) only looks at paid Invoices. It never reads `User.endDate`.

When changing auth or membership logic, confirm which stack the surrounding code belongs to. Prefer the phone/JWT + `User` fields approach for new work unless told otherwise, and don't mix `getServerSession` with `auth-token` in the same feature.

## Known issues (don't "discover" these as regressions)

- `app/dashboard/page.tsx` imports and renders `app/admin/users/page.tsx`. `/admin/users` redirects to `/admin/login`, which does not exist.
- The public header no longer links to any login page. The member and auth pages still use the old FitZone branding and blue `primary` colors.
- The README describes the legacy email/NextAuth flow and its demo accounts (`admin@gym.local`).
- `create-admin.js` (untracked, repo root) hardcodes a MongoDB Atlas connection string with credentials. Don't commit it. It should read `MONGODB_URI` from the environment instead.

## Frontend conventions

- Interactive pages are `'use client'` and fetch data in `useEffect`. New-flow pages use `fetch`, legacy pages use `axios`.
- Icons come from FontAwesome (`@fortawesome/react-fontawesome` + `free-solid-svg-icons`). Import each icon by name; a missing import breaks the build.
- Public pages use a dark theme (`bg-black text-white`) through `components/Layout`. The Tailwind config defines `primary` and `secondary` color scales.
- `app/training/interactive/page.tsx` has an SVG muscle diagram with scroll-synced selection, built with `framer-motion` and `react-intersection-observer`.

## Git

Commit only when asked. Recent commits end with a `Co-Authored-By` attribution line.
