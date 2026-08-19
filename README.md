# ARCA — Arakan Rohingya Cultural Association

Website for ARCA, built with React, React Router, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Outputs a static site to `dist/`, deployable to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc.).

## Project structure

- `src/pages/` — one file per route (Home, About, Programs, Gallery, Get Involved, Donate, Contact).
- `src/components/` — shared UI: Navbar, Footer, forms, animated counters, testimonial carousel, image placeholders, decorative motifs.
- `tailwind.config.js` — the color system (teal/terracotta/saffron/rose), fonts (Fraunces + Inter), and animation tokens. Adjust colors here to retheme the whole site.

## Photos

Real event photography has not been supplied yet, so every photo slot on the site is filled with a styled placeholder (gradient + decorative pattern + caption). Each placeholder carries a `data-photo-slot="..."` attribute naming exactly what photo belongs there — search the codebase for `data-photo-slot` or open `src/components/ImagePlaceholder.jsx` to see how to swap in real images (replace the placeholder with an `<img>` or background image using the same rounded/aspect-ratio wrapper).

## Donation & contact forms

The Donate, Contact, Volunteer, and Newsletter forms are fully interactive on the front end but are **not wired to any backend or payment processor**. Before launch:

- Connect a real payment processor (Stripe, PayPal, etc.) to the Donate page (`src/pages/Donate.jsx`).
- Connect the Contact/Volunteer/Newsletter forms to an email service, CRM, or mailing list provider (e.g. Formspree, Mailchimp, Buttondown).

## Notes on tone

Per the brief, imagery placeholders and copy were written to center dignity, culture, and resilience rather than hardship. Replace placeholder photography with authentic, joyful, community-centered images of music, art, and gathering — avoid generic "sad refugee" stock photography.
