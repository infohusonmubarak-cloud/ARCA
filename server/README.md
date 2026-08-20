# ARCA backend

Node.js + Express API backing the ARCA website: donations (Stripe Checkout),
the Contact/Volunteer/Newsletter forms, and the admin panel. Data lives in
PostgreSQL via Prisma.

## Local setup

1. **Get a local PostgreSQL database.** Easiest options:
   - Docker: `docker run --name arca-pg -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres`
   - Or install Postgres directly (postgresapp.com on Mac, postgresql.org on Windows/Linux).
   - Or skip local Postgres entirely and point `DATABASE_URL` at a free cloud instance (Neon, Supabase, or the Render database you'll set up for production anyway — see Deployment below).

2. **Install dependencies and configure environment variables:**

   ```bash
   cd server
   npm install
   cp .env.example .env
   ```

   Open `.env` and fill in `DATABASE_URL` at minimum. See [Environment variables](#environment-variables) below for what every value means; Stripe keys can stay as placeholders until you get to payment testing.

3. **Create the database tables:**

   ```bash
   npx prisma migrate dev --name init
   ```

4. **Create your first admin login:**

   ```bash
   npm run create-admin
   ```

   It prompts interactively for an email and a password (masked as you type — never passed as a command-line argument, so it never lands in shell history). Running it again with an email that already exists prompts to reset that admin's password instead — it's also how you'd recover a forgotten one. There's no self-service admin sign-up UI on purpose; adding/removing admins is a deliberate, one-at-a-time terminal action.

5. **Run the API:**

   ```bash
   npm run dev
   ```

   It listens on `http://localhost:4000` by default (`PORT` in `.env`). Point the frontend's `VITE_API_URL` at this address for local development.

6. **Browse your data (optional):** `npx prisma studio` opens a local GUI for the database.

## Database schema

Defined in `prisma/schema.prisma`, five tables:

| Table                   | Purpose                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `Donation`               | One row per donation attempt. Created `PENDING` when someone starts Stripe Checkout, flipped to `PAID`/`FAILED`/`CANCELED`/`REFUNDED` by the Stripe webhook. Stores the Stripe checkout session/payment intent/subscription/customer IDs so it can be reconciled in the Stripe Dashboard. |
| `Volunteer`              | Volunteer sign-up form submissions. `contacted` is toggled from the admin panel.                  |
| `ContactSubmission`      | Contact form submissions. `read` is toggled from the admin panel.                                 |
| `NewsletterSubscriber`   | Newsletter emails. Unique on `email` — resubscribing is a no-op, not an error.                    |
| `AdminUser`              | Admin logins. `passwordHash` is bcrypt (12 rounds), never plaintext. `role` is `ADMIN` or `SUPERADMIN` (role isn't currently used to restrict anything — it's there for when you need to distinguish admin permission levels later). `failedAttempts`/`lockedUntil` implement account lockout; `totpSecretEnc`/`totpEnabled` implement optional 2FA (secret encrypted at rest, see [Security](#security)). |
| `RefreshToken`           | One row per issued refresh token, hashed at rest — see [Security](#security).                     |

## How the Stripe integration works

1. Frontend calls `POST /api/donations/checkout` with an amount, frequency (one-time/monthly), donor name, and email.
2. The backend creates a Stripe Checkout Session (`mode: 'payment'` for one-time, `mode: 'subscription'` for monthly) and a matching `Donation` row with `status: PENDING`, then returns the Checkout URL.
3. The frontend redirects the browser to that URL — card entry happens entirely on Stripe's hosted page. **The backend and frontend never see or store a card number.**
4. Stripe redirects back to `/donate/success?session_id=...` regardless of outcome. That page asks the backend for the donation's current status — which is `PENDING` until step 5 has happened.
5. Stripe sends a `checkout.session.completed` webhook event to `POST /api/webhooks/stripe`, which verifies the event's signature and flips the `Donation` row to `PAID`. This is the source of truth for whether a donation actually succeeded — the success-page redirect alone is not (a user can close the tab, lose connection, etc. after paying).

### Testing the Stripe flow locally

You need the [Stripe CLI](https://docs.stripe.com/stripe-cli) to forward webhook events to your machine:

```bash
stripe login
stripe listen --forward-to localhost:4000/api/webhooks/stripe
```

It prints a webhook signing secret (`whsec_...`) — put that in your local `.env` as `STRIPE_WEBHOOK_SECRET`. Use one of [Stripe's test card numbers](https://docs.stripe.com/testing) (e.g. `4242 4242 4242 4242`, any future expiry, any CVC) to complete a test checkout.

## Security

This app follows a defense-in-depth set of practices rather than relying on
any single protection. None of this makes a site "unhackable" — that's not
a real claim anyone can make — but together it makes ARCA a genuinely
difficult, low-value target for the common attacks that actually hit small
nonprofit sites.

- **Passwords**: bcrypt, cost factor 12.
- **Access tokens**: JWTs, 15-minute expiry. **Refresh tokens**: opaque
  random values, hashed at rest (`RefreshToken.tokenHash`, never stored
  raw), rotated on every use — an old refresh token stops working the
  moment a newer one is issued from it, which turns a stolen-and-replayed
  token into a detectable event (a `refresh_failed` log line) rather than a
  silent takeover. Delivered to the frontend in the response body (not an
  httpOnly cookie) because the frontend (Vercel) and backend (Render)
  are on different domains — cross-site cookies need `SameSite=None`,
  which only works over HTTPS and breaks local dev. This is a documented
  tradeoff: httpOnly cookies resist XSS better, but aren't practical for
  this hosting split without a custom shared domain.
- **Account lockout**: 5 failed logins locks the account for 15 minutes
  (`AdminUser.failedAttempts`/`lockedUntil`), independent of and in
  addition to the IP-based rate limit on `/login` — so a distributed
  attack (many IPs, one account) is still stopped.
- **Two-factor authentication (TOTP)**: optional per admin, enabled from
  the admin panel's Security page (`/admin/security`) with any
  standard authenticator app. The secret is encrypted at rest
  (`totpSecretEnc`, AES-256-GCM via `TOTP_ENCRYPTION_KEY`) so a raw
  database dump alone doesn't hand over anyone's 2FA. **Strongly
  recommended** — admin login is the single highest-value target on this
  site, and this is the one place where a determined, sustained attacker
  actually contends with something other than lockout timers. Enable it
  once you have your first admin account working.
- **Input validation**: every request body is validated with `zod`
  (`src/lib/schemas.js`) before it reaches any handler — public forms and
  admin endpoints alike. Nothing trusts client input by type or shape.
- **SQL injection**: every query goes through Prisma's query builder,
  which parameterizes values automatically. There is exactly one raw SQL
  query in the codebase (the dashboard's monthly-totals aggregate) and
  it's fully static — no request input is interpolated into it at all,
  so there's nothing there for an attacker to inject through. See the
  comment directly above that query in `src/routes/adminData.js`.
- **CORS**: locked to the exact origins in `ALLOWED_ORIGINS` — never `*`.
  An unrecognized origin gets no `Access-Control-Allow-Origin` header at
  all, not a permissive one.
- **Admin routes**: every route under `/api/admin/*` (except `/login` and
  `/refresh` themselves) requires a valid, unexpired access token on
  *every* request via the `requireAdmin` middleware — this is enforced
  server-side regardless of what the frontend's routing shows or hides.
  Hiding the `/admin` link from a nav bar is not, and was never, the
  actual protection.
- **Security headers**: `helmet` sets the standard battery of headers —
  notably blocking MIME-sniffing and clickjacking via framing.
- **Rate limiting**: three tiers — a broad general limit across all of
  `/api` (300/15min/IP), a tighter one on public write endpoints
  (contact/volunteer/newsletter/donations, 8/15min/IP, shared across
  those four so one IP can't just spread abuse across them), and the
  login-specific limiter (10/15min/IP) plus the account lockout above.
- **Payload size**: JSON bodies capped at 100kb — comfortably more than
  any legitimate request needs, small enough to blunt naive flood
  attempts.
- **Error handling**: the global error handler (`src/middleware/errorHandler.js`)
  never sends `err.message`, `err.stack`, or any Prisma error detail to
  the client — only a generic message (server-side `console.error` still
  captures the real thing for debugging, which Render's log viewer
  picks up automatically). Verified by hand: malformed JSON, unknown
  routes, and "record not found" responses were all checked to confirm
  none of them leak internals.
- **Logging**: failed logins, lockouts, refresh failures, and admin
  actions (marking items read/contacted, exporting the newsletter list,
  enabling/disabling 2FA) are logged as structured JSON to stdout via
  `src/lib/logger.js` — Render captures stdout automatically, so this
  needs no separate logging service. Passwords, tokens, and TOTP codes
  are redacted by key name before anything is logged, never passed
  through in full.
- **Dependencies**: `npm audit` shows 0 vulnerabilities on the frontend.
  The backend has one known high-severity advisory in `deepmerge-ts`, a
  transitive dependency of Prisma's *CLI* config loader — it's a
  build-time-only tool (not present in the running server), the
  vulnerability is a stack-exhaustion DoS that requires feeding it a
  maliciously deep object graph, and nothing in this codebase does that.
  No fix is available upstream yet; re-run `npm audit` periodically and
  update when one lands.

None of the above was taken on faith — every mechanism (lockout, 2FA
setup/enable/login-with-2FA/disable, refresh rotation and revocation,
validation rejecting bad input, CORS rejecting an unrecognized origin,
PATCH endpoints rejecting malformed bodies, security headers being
present, error responses staying generic) was exercised end-to-end
against a running instance of this exact code before being called done.

## Environment variables

See `.env.example` for the full list with inline explanations. Summary:

| Variable               | What it's for                                                                 |
| ------------------------ | -------------------------------------------------------------------------------- |
| `DATABASE_URL`          | PostgreSQL connection string.                                                   |
| `JWT_SECRET`             | Signs admin login tokens. Any long random string; generate with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. |
| `STRIPE_SECRET_KEY`      | From the Stripe Dashboard. Test key (`sk_test_...`) until you're ready for real money. |
| `STRIPE_WEBHOOK_SECRET`  | Verifies incoming webhook events actually came from Stripe.                     |
| `FRONTEND_URL`           | Single canonical frontend URL, used to build Stripe Checkout redirect URLs.      |
| `ALLOWED_ORIGINS`        | Comma-separated origins allowed to call this API (CORS).                        |
| `PORT`                   | Local dev port. Most hosts set this automatically in production.                |
| `TOTP_ENCRYPTION_KEY`    | Encrypts admin 2FA secrets at rest. 64-char hex string; generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. |

## Deployment (Render)

These are exact steps for [Render](https://render.com), which has a free Postgres tier and a cheap always-on web service tier — good fit for a small nonprofit. Railway and Fly.io work too if you'd rather use one of those; the steps are conceptually the same (provision Postgres, provision a Node web service, set env vars, point it at `server/`).

**I can't create the Render account or database for you** — that requires you to sign up and provide your own billing/identity details, which isn't something I can do on your behalf. Here's exactly what to click:

1. **Create the database.** In the Render dashboard: **New → PostgreSQL**. Give it a name (e.g. `arca-db`), pick the free tier, create it. Once it's up, copy the **Internal Database URL** (you'll use this instead of the external one since the web service will live in the same Render network — it's faster and doesn't count against external bandwidth).

2. **Create the web service.** **New → Web Service** → connect your GitHub account → select the `ARCA` repo.
   - **Root Directory:** `server` (important — this repo has the frontend at the root and the backend in this subfolder).
   - **Runtime:** Node.
   - **Build Command:** `npm install && npx prisma generate`
   - **Start Command:** `npx prisma migrate deploy && node src/index.js`
     (`migrate deploy` applies any pending migrations on every deploy — safe to run repeatedly, it's a no-op if nothing changed.)
   - **Instance type:** free or the cheapest paid tier (free tier spins down after inactivity, which means the first request after idle is slow — fine for a low-traffic nonprofit site, but worth knowing).

3. **Set environment variables.** In the web service's **Environment** tab, add:
   - `DATABASE_URL` — the Internal Database URL from step 1.
   - `JWT_SECRET` — a long random string (generate it as shown in the table above).
   - `STRIPE_SECRET_KEY` — from your Stripe Dashboard (test key first).
   - `STRIPE_WEBHOOK_SECRET` — see step 5, you'll come back to this.
   - `FRONTEND_URL` — your Vercel deployment URL (e.g. `https://arca.vercel.app`, or your custom domain once one's attached). No trailing slash.
   - `ALLOWED_ORIGINS` — the same Vercel URL.
   - `TOTP_ENCRYPTION_KEY` — a long random hex string (generate it as shown in the table above). Keep a backup somewhere safe — losing it invalidates every admin's 2FA setup.
   - `NODE_ENV` — `production`

4. **Deploy.** Render builds and starts the service automatically. Once it's live, note its URL (e.g. `https://arca-api.onrender.com`).

5. **Create the Stripe webhook** now that you have a real backend URL. In the [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/webhooks), add an endpoint: `https://arca-api.onrender.com/api/webhooks/stripe`, listening for at least `checkout.session.completed`, `checkout.session.async_payment_failed`, `customer.subscription.deleted`, and `charge.refunded`. Stripe gives you a signing secret (`whsec_...`) — set that as `STRIPE_WEBHOOK_SECRET` in Render's environment tab (this triggers a redeploy).

6. **Point the frontend at it.** In the Vercel dashboard for this project: **Settings → Environment Variables**, add `VITE_API_URL` = `https://arca-api.onrender.com`. Redeploy (Vercel does this automatically on the next push, or trigger one manually) to rebuild with that value baked in.

7. **Create your production admin login.** Render's dashboard has a **Shell** tab for the web service — open it and run:
   ```bash
   npm run create-admin
   ```
   It prompts for an email and password right there in the shell.
   Then log in at `/admin/login` and turn on 2FA immediately from the Security page — this is the account that can see donor emails, mark donations, and export the newsletter list, so it's worth the 60 seconds.

8. **HTTPS**: both Vercel and Render serve everything over HTTPS automatically — there's no toggle to find, it's just on. Confirm by checking the padlock on both URLs once live; if either ever shows plain `http://`, something's misconfigured (e.g. a custom domain added without its own certificate).

For the full ordered version of all of this (including the Stripe test-donation walkthrough and switching to live mode), see **[DEPLOYMENT.md](../DEPLOYMENT.md)** in the repo root — treat that as the canonical checklist and this section as background on *why* each piece is set up the way it is.

## What you (the human) still need to do

I can write and verify all of the code above, but these steps require you specifically:

- **Create a Render account** and a Vercel account, and go through the deployment steps above — account creation and billing setup can't be done by an AI tool on your behalf.
- **Create a Stripe account** at [stripe.com](https://stripe.com) and get your API keys from the Dashboard. Start in test mode (no real account/banking details needed yet) — the site works end-to-end with test-mode keys and Stripe's test card numbers.
- **Decide how ARCA receives donated funds before going live with real payments.** Stripe will ask, when you activate a live account, whether it's paying out to an individual, a registered business/nonprofit entity, or (common for grassroots groups without their own 501(c)(3)/equivalent registration) a **fiscal sponsor** — an established nonprofit that receives funds on your behalf and passes them through, usually for a small percentage fee. If ARCA doesn't yet have its own registered nonprofit status or a bank account in the organization's name, look into a fiscal sponsor before flipping Stripe to live mode — Stripe's payout destination has to match a real, verifiable bank account and legal entity.
- **Switch Stripe from test to live mode** when ready: get live API keys (`sk_live_...`), create a *second* webhook endpoint in live mode (test and live mode webhooks are separate), and update Render's environment variables. Do this only after the fiscal-sponsor/bank-account question above is settled.
- **Set the environment variables** listed above in Render's dashboard and Vercel's dashboard — I've told you exactly what each one should be, but I don't have access to your Render or Vercel account settings to enter them myself.
- **(Optional) Custom domain / DNS**, if ARCA wants something like `arcaculture.org` instead of the default `vercel.app`/`onrender.com` URLs. Both Vercel and Render support custom domains with instructions in their own dashboards once you own a domain.
- **Turn on 2FA on your own GitHub, Vercel, Render, and Stripe accounts** (not the ARCA admin panel — your actual account logins on those platforms). This is worth saying plainly: for a small site like this, a weak or reused password on any of these is a bigger realistic risk than anything in the application code — each one alone can hand over the deploy pipeline, database credentials, or the ability to move money. All four have this under their account security settings; it takes a few minutes per account.
- **Enable 2FA on the ARCA admin account itself** once it's created (step 7 above) — the code supports it, but turning it on is a deliberate action only you can take after logging in.
