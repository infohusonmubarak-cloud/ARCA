# ARCA Deployment Checklist

Everything code/config-side is done. This is the ordered list of what's left
— all of it requires your own accounts, identity, or a click only you can
make. Work through it top to bottom; later steps depend on earlier ones.

- [ ] **1. Create a Render account** at [render.com](https://render.com).

- [ ] **2. Create the PostgreSQL database.**
  Render dashboard → **New → PostgreSQL** → name it (e.g. `arca-db`) → free tier → Create.
  Once it's up, copy the **Internal Database URL** — you'll paste it into step 4.

- [ ] **3. Create the Render web service** for the backend.
  Render dashboard → **New → Web Service** → connect your GitHub account → select the `ARCA` repo, and set:
  | Setting | Value |
  |---|---|
  | Root Directory | `server` |
  | Runtime | Node |
  | Build Command | `npm install && npx prisma generate` |
  | Start Command | `npx prisma migrate deploy && node src/index.js` |
  | Instance Type | Free (or cheapest paid — free spins down after inactivity, so the first request after idle is slow) |

- [ ] **4. Set every environment variable** on that web service (Environment tab). Exact values/generation commands, pulled from `server/.env.example`:

  | Variable | Value |
  |---|---|
  | `DATABASE_URL` | The Internal Database URL from step 2 |
  | `JWT_SECRET` | Generate: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
  | `TOTP_ENCRYPTION_KEY` | Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` — back this up somewhere safe; losing it invalidates every admin's 2FA |
  | `STRIPE_SECRET_KEY` | `sk_test_...` from step 7 below (test mode first) |
  | `STRIPE_WEBHOOK_SECRET` | `whsec_...` from step 9 below (you'll come back to this after the service is live) |
  | `FRONTEND_URL` | `https://infohusonmubarak-cloud.github.io/ARCA` |
  | `ALLOWED_ORIGINS` | `https://infohusonmubarak-cloud.github.io` |
  | `NODE_ENV` | `production` |

  You won't have the Stripe values yet on the first pass — set everything else, deploy, then come back and add the Stripe ones (steps 7–9), which triggers a redeploy automatically.

- [ ] **5. Deploy and note the URL.** Render builds and starts the service. Copy its URL once live (e.g. `https://arca-api.onrender.com`) — you need it for the next two steps.

- [ ] **6. Point the frontend at the real backend.**
  GitHub repo → **Settings → Secrets and variables → Actions → Variables** → add `VITE_API_URL` = your Render URL from step 5 (no trailing slash).
  Then push anything to `main` (or re-run the Pages workflow from the Actions tab) to rebuild the frontend with that value baked in — Vite only reads it at build time.

- [ ] **7. Create a Stripe account** at [stripe.com](https://stripe.com). No banking/business details needed yet — you can build and test the entire flow in test mode first.

- [ ] **8. Get your test-mode Stripe key.**
  [Stripe Dashboard → Developers → API keys](https://dashboard.stripe.com/test/apikeys) (make sure the toggle in the dashboard says **Test mode**) → copy the **Secret key** (`sk_test_...`) → paste into Render's `STRIPE_SECRET_KEY` (step 4).

- [ ] **9. Create the Stripe webhook and verify one real test donation.**
  1. [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/test/webhooks) → **Add endpoint** → URL: `https://<your-render-url>/api/webhooks/stripe` → select events: `checkout.session.completed`, `checkout.session.async_payment_failed`, `customer.subscription.deleted`, `charge.refunded`.
  2. Copy the signing secret (`whsec_...`) it gives you → paste into Render's `STRIPE_WEBHOOK_SECRET` (step 4) → this redeploys the service.
  3. On the live site, go to Donate, enter any amount, and pay with Stripe's test card: `4242 4242 4242 4242`, any future expiry date, any 3-digit CVC, any billing ZIP.
  4. Confirm it end-to-end: you should land on the success page showing a confirmed (not "pending") donation, and it should show up in the admin dashboard (step 12) with status `PAID`. If it stays "pending," check the webhook's delivery log in the Stripe dashboard for the specific error.

- [ ] **10. Switch to live Stripe keys, when ARCA is actually ready to accept real money** (not before — settle the fiscal question below first).
  - **First, decide how ARCA receives funds**: Stripe will ask, when you activate a live account, whether payouts go to an individual, a registered business/nonprofit, or a **fiscal sponsor** (an established nonprofit that receives funds on your behalf, usually for a small fee) — common for grassroots groups without their own 501(c)(3)-equivalent registration. Settle this before going live; the payout destination must match a real, verifiable bank account and legal entity.
  - Once ready: [Stripe Dashboard](https://dashboard.stripe.com) → toggle out of test mode → **Developers → API keys** → copy the **live** secret key (`sk_live_...`).
  - Create a *second*, separate webhook endpoint in live mode (same URL and events as step 9 — test and live webhooks are entirely separate) and get its own `whsec_...`.
  - In Render: replace `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` with the live values. Nothing else changes — no code, no other env vars, no redeploy steps beyond saving those two values (which triggers Render's automatic redeploy).

- [ ] **11. Turn on 2FA on your own account logins** — GitHub, Render, and Stripe, all three. This is separate from (and arguably more important than) 2FA on the ARCA admin panel below: a weak or reused password on any of these three accounts is a bigger realistic risk than anything in the application code, since each one alone can hand over the deploy pipeline, the database, or the ability to move money. Each platform has this under its own account security settings — a few minutes per account.

- [ ] **12. Create your first ARCA admin account.**
  Render dashboard → your web service → **Shell** tab → run:
  ```bash
  npm run create-admin
  ```
  It prompts for an email and a password (typed, masked — never passed as a command-line argument) and creates the account.

- [ ] **13. Log in and enable 2FA on that admin account.**
  Go to `https://infohusonmubarak-cloud.github.io/ARCA/#/admin/login`, sign in, then open the **Security** page in the sidebar and follow the setup flow with any authenticator app (Google Authenticator, Authy, etc.). This is the single highest-value target on the whole site — worth the 60 seconds.

- [ ] **14. (Optional) Custom domain**, if ARCA wants e.g. `arcaculture.org` instead of the default `github.io`/`onrender.com` URLs. Both GitHub Pages and Render support this from their own dashboards once you own the domain — HTTPS is provisioned automatically either way, nothing extra to configure.

---

**Already done, nothing for you to do:** HTTPS (both platforms enforce it automatically), CORS lockdown, rate limiting, input validation, SQL-injection safety, account lockout, error-message sanitization, security headers, and structured logging — see [server/README.md § Security](server/README.md#security) for the full detail on each.
