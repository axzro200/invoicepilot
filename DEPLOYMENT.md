# Deployment notes

InvoicePilot is a static-friendly Next.js 16 app. These are the exact steps used
to put the first version online.

- Live site: https://invoicepilot-one.vercel.app
- Repository: https://github.com/axzro200/invoicepilot (private)
- Vercel project: `sak085128-5301/invoicepilot`, connected to the GitHub repo, so
  every push to `main` redeploys production.
- `NEXT_PUBLIC_SITE_URL` is set to the live URL in the Vercel Production env.
- `NEXT_PUBLIC_CONTACT_EMAIL` is still the placeholder; set it before launch.

## GitHub

The repository is private by default. The committed tree excludes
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
