# Roque Performance Marketing — Website

Premium marketing site built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy (free, ~5 minutes)

1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → import the repo
3. Click Deploy. Done — Vercel auto-detects Next.js.

## Before you launch — replace the placeholders

Everything to customize lives in **`lib/site.ts`**:

- `calendlyUrl` — your real Calendly link (this powers every CTA button)
- `email`, `phone`, `address` — your contact info
- `url` — your domain (used for SEO metadata)
- `social` — your LinkedIn / Instagram / X links

Also update:

- **Testimonials** — `components/home/Testimonials.tsx` (placeholders; swap in real quotes as you get clients)
- **Case studies** — `components/home/Results.tsx` (illustrative numbers; replace with real client data)
- **Contact form** — `components/contact/ContactForm.tsx` currently opens the visitor's email app. To collect submissions properly, wire it to a free service like Formspree (swap the `handleSubmit` for a `fetch` POST to your Formspree endpoint).

## Structure

```
app/            pages (/, /about, /contact) + layout + global styles
components/
  home/         all homepage sections
  contact/      contact form
  layout/       navbar + footer
  ui/           buttons, containers, icons, motion helpers
lib/            site config (edit this first!) + utils
```
