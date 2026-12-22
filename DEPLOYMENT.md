# Deployment notes

InvoicePilot is a static-friendly Next.js 16 app. These are the exact steps used
to put the first version online.

- Live site: https://invoicepilot-one.vercel.app
- Repository: https://github.com/axzro200/invoicepilot (public)
- Vercel project: `sak085128-5301/invoicepilot`, connected to the GitHub repo, so
  every push to `main` redeploys production.
- `NEXT_PUBLIC_SITE_URL` is set to the live URL in the Vercel Production env.
- `NEXT_PUBLIC_CONTACT_EMAIL` is still the placeholder; set it before launch.

## Search discovery

- Google Search Console: URL-prefix property `https://invoicepilot-one.vercel.app/`
  verified with `public/googleb47353d761b6715d.html`; sitemap submitted and
  accepted (10 pages discovered). Keep that verification file in `public/`.
- IndexNow: key `cf38df4624ae49a1b6551e5ff954341b` is hosted at
  `/<key>.txt`; submit URLs with `POST https://api.indexnow.org/indexnow`
  (host, key, keyLocation, urlList) after publishing new pages. Bing, Yandex
  and partners consume it.
- Social share image: `public/og.png` (1200x630), referenced from every page's
  Open Graph and Twitter metadata.
- Sitemap URLs have no trailing slash because Next.js 308-redirects the
  trailing-slash form to the non-slash canonical URL.

## GitHub

The repository is public. The committed tree excludes
`node_modules`, `.next`, `.vercel` and all `.env*` files except `.env.example`.

## Vercel

1. `vercel login` (browser sign-in).
2. `vercel link` from the project directory, or `vercel --yes` on first deploy.
3. Set the environment variables in the Vercel project (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` — the production URL Vercel gives you
   - `NEXT_PUBLIC_CONTACT_EMAIL` — your real inbox
   - checkout / license variables when you are ready to sell Pro
4. `vercel --prod`.

After changing environment variables, redeploy so they are baked into the
client bundle.
