# ARCA — Arakan Rohingya Cultural Association

Website for ARCA: a React + Tailwind frontend (this folder) and a Node/Express +
PostgreSQL backend (`server/`) that handles donations (via Stripe), the
Contact/Volunteer/Newsletter forms, and an admin panel.

Frontend and backend are separate deployables even though they live in one
repo: the frontend is a static Vite build (deployed to Vercel), the backend
needs a real, persistent Node process and a database (Render — Vercel's
serverless functions aren't a good fit for a long-lived Express + Prisma +
DB-connection setup). One repo just means one place for issues/PRs and no
duplicated tooling; it doesn't change how each half deploys.

## Getting started (frontend)

```bash
npm install
cp .env.example .env   # set VITE_API_URL to your local backend, e.g. http://localhost:4000
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Getting started (backend)

See **[server/README.md](server/README.md)** for the full guide — local setup,
database schema, Stripe webhook testing, and deployment. Quick version:

```bash
cd server
npm install
cp .env.example .env   # fill in DATABASE_URL, JWT_SECRET, Stripe keys, etc.
npx prisma migrate dev --name init
npm run create-admin   # prompts for email + password interactively
npm run dev
```

## Build for production

```bash
npm run build
```

Outputs a static site to `dist/`, deployable to any static host — this project is set up for Vercel specifically (see `vercel.json`'s SPA rewrite rule, needed so React Router can handle client-side routes like `/donate` on a direct load or refresh).

## Deployment

**Frontend:** deployed to Vercel, which builds and redeploys automatically on every push to `main` once the GitHub repo is connected there (Vercel auto-detects the Vite preset — no config needed beyond that). It needs one environment variable set in the Vercel dashboard: `VITE_API_URL`, pointing at the deployed backend (e.g. `https://arca-api.onrender.com`) — Vite bakes this into the JS bundle at build time, so a change there triggers a redeploy rather than taking effect instantly.

**Backend:** needs a real Node host + PostgreSQL database — deployed on Render. Full step-by-step instructions (plus the Stripe account/webhook setup) are in **[server/README.md](server/README.md)** and **[DEPLOYMENT.md](DEPLOYMENT.md)**.

## Project structure

- `src/pages/` — one file per public route (Home, About, Programs, Gallery, Get Involved, Donate + DonateSuccess, Contact).
- `src/admin/` — the admin panel (login, dashboard, volunteers/contacts/newsletter management), gated behind `/admin/*` and a JWT login — see [Admin panel](#admin-panel) below.
- `src/components/` — shared UI: Navbar, Footer, forms, animated counters, testimonial carousel, image placeholders, decorative motifs.
- `src/lib/api.js` — the frontend's one point of contact with the backend API.
- `tailwind.config.js` — the color system (teal/terracotta/saffron/rose), fonts (Fraunces + Inter), and animation tokens. Adjust colors here to retheme the whole site.
- `server/` — the backend API. See [server/README.md](server/README.md).

## Photos

The navbar/footer logo and homepage hero photo are real ARCA assets (`src/assets/logo.png`, `src/assets/hero-cover.jpg`). Every other photo slot on the site is still a styled placeholder (gradient + decorative pattern + caption) until more real photography is supplied. Each placeholder carries a `data-photo-slot="..."` attribute naming exactly what photo belongs there — search the codebase for `data-photo-slot` or open `src/components/ImagePlaceholder.jsx` to see how to swap one in (replace it with an `<img>` using the same rounded/aspect-ratio wrapper).

## Donations, forms & admin panel

The Donate, Contact, Volunteer, and Newsletter forms are wired to a real backend (`server/`) — submissions are saved to a PostgreSQL database, and donations go through Stripe Checkout. None of this works until the backend is deployed and configured (see below) — until then, submitting a form will show an error because `VITE_API_URL` has nowhere real to point.

### Admin panel

A login-gated admin area lives at `/admin/login` (e.g. `https://<your-vercel-domain>/admin/login`). It's part of this same frontend build — protection comes from the backend requiring a valid JWT on every admin API call, not from the route being hidden. From it you can:

- View a dashboard: total raised, recent donations, a monthly-totals bar chart.
- View volunteer sign-ups and mark them contacted.
- View contact form submissions and mark them read.
- View and export (CSV) the newsletter subscriber list.

Admin accounts are created from the command line (see `server/README.md`) — there's no self-service sign-up, by design.

## Notes on tone

Per the brief, imagery placeholders and copy were written to center dignity, culture, and resilience rather than hardship. Replace placeholder photography with authentic, joyful, community-centered images of music, art, and gathering — avoid generic "sad refugee" stock photography.
