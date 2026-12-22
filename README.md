# InvoicePilot

A free invoice generator for freelancers, built with Next.js 16 (App Router), React 19 and Tailwind CSS 4. It is designed to be a real, low-maintenance online business: free tool + traffic (SEO and guides) + optional one-time Pro upgrade + native ad slots + affiliate recommendations.

Everything runs in the browser. Invoice drafts are saved to local storage; no database, no login and no server cost are required.

## Features

- **Typography & motion** — Inter for UI text and Fraunces for display headings (self-hosted via `next/font`, no layout shift), scroll-driven reveal animations with `prefers-reduced-motion` support, and a dotted-grid hero background.
- **Interactive hero preview** — visitors can switch Classic / Modern / Minimal directly on the home page without leaving it.
- **Editor** — sender and client details, invoice/PO numbers, issue and due dates, unlimited line items, percentage or fixed discounts, custom tax label and rate, payment details, notes and terms. One-click **Quick start** chips apply a profession preset.
- **Totals calculated automatically** — line amounts, subtotal, discount, tax and total due update as you type.
- **37 currencies** with correct symbols and formatting.
- **3 print-ready templates** — Classic, Modern and Minimal — plus 6 brand accent colours.
- **One-page A4 PDF export** — uses the browser's print dialog ("Save as PDF"); no PDF library or server needed.
- **Autosave** to the browser's local storage, so a draft survives a reload.
- **6 profession presets** — designer, developer, consultant, writer, tutor, photographer (deep-linkable via `/invoice?preset=designer`).
- **Pro upgrade ($19 one-time)** — removes the watermark, unlocks logo upload and any custom brand colour, with license activation for Lemon Squeezy, Gumroad or a static code.
- **SEO built in** — metadata, Open Graph, JSON-LD (SoftwareApplication, FAQPage, Product, Article), `sitemap.xml`, `robots.txt` and three long-form guides.
- **Monetization slots** — Pro panel, AdSense slot component, and an affiliate recommendations box whose links become `rel="sponsored"` automatically once env vars are set.

## Quick start

Requires Node.js 20.9+ (tested on Node 26).

```bash
cd invoicepilot
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm start       # run the production server locally
npm run lint    # eslint
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Marketing home: hero, how it works, features, template showcase, pricing teaser, guides, FAQ |
| `/invoice` | The invoice generator and live preview |
| `/templates` | Template showcase and profession presets |
| `/guides` | Guide index |
| `/guides/[slug]` | Three SEO guides on invoicing |
| `/pricing` | Free vs Pro comparison, purchase panel, license activation, FAQ |
| `/privacy`, `/terms` | Legal pages (templates — review before launch) |
| `/sitemap.xml`, `/robots.txt` | Generated from `src/app/sitemap.ts` and `src/app/robots.ts` |

## Configuration

Copy `.env.example` to `.env.local` and fill in what you need. Everything is optional for local development.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live domain. Used for canonical URLs, sitemap, robots and Open Graph. **Set this before launch.** |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact address shown in the footer and legal pages. |
| `NEXT_PUBLIC_CHECKOUT_URL` | Payment link for Pro. While blank, the buy button is disabled. |
| `NEXT_PUBLIC_LICENSE_PROVIDER` | `lemonsqueezy`, `gumroad` or `static`. |
| `NEXT_PUBLIC_GUMROAD_PRODUCT_ID` | Gumroad product ID (only for `gumroad`). |
| `NEXT_PUBLIC_UNLOCK_CODE` | A single shared code for `static` mode (testing / manual fulfillment). |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense publisher ID, e.g. `ca-pub-1234567890123456`. Ads render only when set. |
| `NEXT_PUBLIC_ADSENSE_SLOT` | Default AdSense ad unit ID. |
| `NEXT_PUBLIC_AFF_WAVE_URL` etc. | Affiliate URLs for the recommended-tools box. When set, links open with `rel="sponsored"`. |

### Turning on payments (Pro)

1. Create the product on [Lemon Squeezy](https://www.lemonsqueezy.com) (recommended — built-in license keys) or [Gumroad](https://gumroad.com). Price it at **$19 one-time**.
2. Enable license keys for the product.
3. Put the checkout URL in `NEXT_PUBLIC_CHECKOUT_URL` and set `NEXT_PUBLIC_LICENSE_PROVIDER=lemonsqueezy` (or `gumroad` plus `NEXT_PUBLIC_GUMROAD_PRODUCT_ID`).
4. Redeploy. Customers paste their license key into the "Already purchased?" box on `/pricing` or the upgrade dialog in the editor.

> `static` mode compares against a code embedded in the client bundle. Use it only for testing or manual fulfillment — it is not real license protection.

### Turning on ads

1. Apply for [Google AdSense](https://adsense.google.com) once the site has original content and real traffic (the guides help).
2. Set `NEXT_PUBLIC_ADSENSE_CLIENT` and `NEXT_PUBLIC_ADSENSE_SLOT`.
3. Redeploy. `<AdSlot />` components on the guide pages start rendering; `adsbygoogle.js` loads from the root layout.

Ad slots are placed on the home/templates/guides/guide pages, **not** inside the invoice editor.

### Turning on affiliate links

Apply to affiliate programs for tools you genuinely recommend (for example Wave, FreshBooks or Bonsai). Put your tracking URLs in the `NEXT_PUBLIC_AFF_*_URL` variables and redeploy. Until then, the box shows plain, non-affiliate links.

## Deploying

The site is fully static-compatible and needs no database or server-side APIs, so free hosting is enough while you grow.

### Vercel (recommended)

1. Push this folder to a GitHub/GitLab repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Add the environment variables from `.env.local`.
4. Deploy, then point your domain at the project.

Every push to `main` redeploys automatically.

### Other hosts

Any host that supports Next.js 16 works (Netlify, Cloudflare via the OpenNext adapter, or your own Node server with `npm run build && npm start`). Ensure the environment variables are set in the host's dashboard before the build.

## Folder structure

```
src/
  app/
    layout.tsx, globals.css       Root layout, metadata, print styles
    page.tsx                      Home page
    invoice/page.tsx              Invoice generator
    templates/page.tsx            Template showcase + presets
    guides/…                      Guide index and detail pages
    pricing/page.tsx              Pricing, checkout and license activation
    privacy/, terms/              Legal pages
    sitemap.ts, robots.ts         SEO routes
    icon.svg                      Favicon
  components/
    invoice-editor.tsx            Editor form, quick-start presets, toolbar, tabs, upgrade dialog
    invoice-preview.tsx           The invoice document (web + print)
    hero-preview.tsx              Home-page interactive template switcher
    pro-panel.tsx                 Buy button + license activation
    site-header.tsx, site-footer.tsx, logo.tsx
    ads-slot.tsx, affiliate-box.tsx, cta-band.tsx
  lib/
    types.ts, currencies.ts, invoice.ts   Data model, formatting, totals, storage
    presets.ts, content.ts                Presets and guide articles
    site.ts                               Site config, pricing, env-driven slots
    license.ts, pro.ts                    License verification and Pro state
```

## How it works

- **State** lives in `InvoiceEditor` (`useState<Invoice>`). Every change updates the live `InvoicePreview` and is autosaved to `localStorage` under `invoicepilot.invoice.v1`.
- **Totals** are computed by `computeTotals()` in `src/lib/invoice.ts` and rounded to two decimals at each step.
- **PDF export** switches to the Preview tab and calls `window.print()`. `globals.css` hides everything except `#invoice-paper`, which is sized to 210mm with zero page margin and `print-color-adjust: exact` so colours are preserved.
- **Pro state** is a license entry in `localStorage` (`invoicepilot.pro.v1`). `usePro()` subscribes to a custom event so the editor updates immediately after activation.
- **Print styling rule**: `body:has(#invoice-paper) :not(:has(#invoice-paper))` hides all non-invoice elements without needing JS.

## Pre-launch checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` to your real domain and inbox.
- [ ] Replace the legal page placeholders with your business name and jurisdiction; have them reviewed if you sell to consumers.
- [ ] Connect checkout and license verification, then make a real test purchase and activate the key.
- [ ] Add your real `og-image` (1200×630) under `src/app/opengraph-image.png` if you want a custom social card.
- [ ] Submit `https://your-domain.com/sitemap.xml` in Google Search Console.
- [ ] Apply for affiliate programs and AdSense once you have traffic.
- [ ] Do a test invoice on desktop and mobile, and open the saved PDF to confirm it looks right.
