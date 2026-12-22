import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus, ShieldCheck, Sparkles } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { ProPanel } from "@/components/pro-panel";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — Free Invoice Generator, Pro for $19 Once",
  description:
    "InvoicePilot is free forever for unlimited invoices, templates, currencies, tax and discounts. Upgrade to Pro for a one-time $19 to remove the watermark, add your logo and use custom brand colours.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing — Free Invoice Generator, Pro for $19 Once",
    description:
      "Free forever for unlimited invoices. Pro is a one-time $19 upgrade with no watermark, your logo and custom brand colours.",
    url: "/pricing",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "InvoicePilot pricing" }],
  },
};

const FREE_INCLUDED = [
  "Unlimited invoices",
  "3 print-ready templates",
  "37 currencies",
  "Percentage or fixed discounts",
  "Custom tax label and rate",
  "Autosave in your browser",
  "No account or email needed",
  "Print-ready A4 PDF export",
];

const COMPARISON: { feature: string; free: boolean; pro: boolean }[] = [
  { feature: "Unlimited invoices", free: true, pro: true },
  { feature: "3 print-ready templates", free: true, pro: true },
  { feature: "37 currencies", free: true, pro: true },
  { feature: "Tax & discounts", free: true, pro: true },
  { feature: "Autosave in your browser", free: true, pro: true },
  { feature: "Print-ready A4 PDF export", free: true, pro: true },
  { feature: "No InvoicePilot watermark", free: false, pro: true },
  { feature: "Upload your logo", free: false, pro: true },
  { feature: "Custom brand colour", free: false, pro: true },
  { feature: "Priority email support", free: false, pro: true },
  { feature: "Lifetime updates", free: true, pro: true },
];

const FAQS = [
  {
    q: "Is Pro a subscription?",
    a: "No. Pro is a single one-time payment of $19. There is no recurring charge, no auto-renewal and nothing to cancel. You get the features as they exist today plus all future Pro updates.",
  },
  {
    q: "How is my license key stored?",
    a: "After purchase you receive a license key by email. Paste it into the activation box on this page and it is stored only in this browser's local storage — we do not keep an account or a copy of your invoices.",
  },
  {
    q: "Can I use the same license on another browser or computer?",
    a: "Yes, within reason. Just enter the same license key on the other browser or device. If activation fails, contact us with your order email and we'll sort it out.",
  },
  {
    q: "Can I use Pro invoices for client work?",
    a: "Absolutely. You can create and send unlimited invoices for your own freelance or business work. You may not resell or redistribute InvoicePilot itself.",
  },
  {
    q: "What is your refund policy?",
    a: "If Pro isn't right for you, email us within 14 days of purchase and we'll refund you in full — no awkward questions.",
  },
];

export default function PricingPage() {
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${site.name} Pro`,
    description:
      "One-time upgrade for InvoicePilot that removes the watermark, adds logo upload and custom brand colours.",
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: String(site.pro.price),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${site.url}/pricing`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-14 text-center sm:px-8 sm:pb-14 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Pricing
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-[3.25rem]">
            Pay once. Own it forever.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            InvoicePilot is free for as long as you like. If you want your
            invoices to look 100% like your business — no footer credit, your
            logo and brand colour — Pro is a single {site.pro.priceLabel}{" "}
            payment.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid items-start gap-6 md:grid-cols-2">
          {/* Free */}
          <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-[0_20px_50px_-38px_rgba(20,32,28,0.4)] sm:p-8">
            <h2 className="text-lg font-semibold text-ink">Free</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Everything a freelancer needs to send a professional invoice
              today.
            </p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl font-semibold text-ink">
                $0
              </span>
              <span className="text-sm text-muted">forever</span>
            </div>
            <ul className="mt-6 flex-1 space-y-3">
              {FREE_INCLUDED.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-ink/85"
                >
                  <Check
                    size={16}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  {feature}
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-sm text-muted">
                <Minus size={16} className="mt-0.5 shrink-0 text-muted/60" />
                A small InvoicePilot credit at the bottom of each invoice
              </li>
            </ul>
            <Link
              href="/invoice"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-5 py-3.5 text-sm font-semibold text-ink transition hover:border-ink/35 hover:bg-cream"
            >
              Start invoicing free
            </Link>
          </div>

          {/* Pro */}
          <div className="relative flex h-full flex-col rounded-3xl border-2 border-accent bg-paper p-7 shadow-[0_30px_70px_-40px_rgba(15,122,95,0.65)] sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                <Sparkles size={18} className="text-accent" />
                Pro
              </h2>
              <span className="rounded-full bg-gold-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold">
                Lifetime deal
              </span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Invoices that look 100% like your business — and nothing like
              ours.
            </p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl font-semibold text-ink">
                {site.pro.priceLabel}
              </span>
              <span className="text-sm text-muted">one-time payment</span>
            </div>

            <div className="mt-6 flex-1">
              <ProPanel showFeatures />
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-accent-soft/60 p-3.5 text-xs leading-relaxed text-ink/75">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent" />
              <span>
                <strong className="font-semibold text-ink">
                  14-day money-back guarantee.
                </strong>{" "}
                If Pro isn&apos;t right for you, email {site.email} within 14
                days for a full refund.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="border-y border-line bg-paper/60">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="text-center font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Compare Free and Pro
          </h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <caption className="sr-only">
                Feature comparison between the Free and Pro plans
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-1/2 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Free
                  </th>
                  <th
                    scope="col"
                    className="rounded-t-xl bg-accent-soft/70 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark"
                  >
                    Pro
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.feature} className="border-t border-line">
                    <th
                      scope="row"
                      className="px-4 py-3.5 text-left font-medium text-ink/85"
                    >
                      {row.feature}
                    </th>
                    <td className="px-4 py-3.5 text-center">
                      {row.free ? (
                        <Check
                          size={17}
                          strokeWidth={2.5}
                          className="mx-auto text-accent"
                          aria-label="Included"
                        />
                      ) : (
                        <Minus
                          size={17}
                          className="mx-auto text-muted/50"
                          aria-label="Not included"
                        />
                      )}
                    </td>
                    <td className="bg-accent-soft/40 px-4 py-3.5 text-center">
                      {row.pro ? (
                        <Check
                          size={17}
                          strokeWidth={2.5}
                          className="mx-auto text-accent"
                          aria-label="Included"
                        />
                      ) : (
                        <Minus
                          size={17}
                          className="mx-auto text-muted/50"
                          aria-label="Not included"
                        />
                      )}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-line">
                  <th className="px-4 py-4 text-left font-semibold text-ink">
                    Price
                  </th>
                  <td className="px-4 py-4 text-center font-semibold text-ink">
                    $0
                  </td>
                  <td className="rounded-b-xl bg-accent-soft/40 px-4 py-4 text-center font-semibold text-accent-dark">
                    {site.pro.priceLabel} once
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-xs text-muted">
            Prices in USD. Pro is a one-time purchase — no subscription and no
            auto-renewal.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="text-center font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Pricing questions
        </h2>
        <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white px-5 sm:px-7">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[15px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-muted transition group-open:rotate-45 group-open:border-accent group-open:text-accent"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    <path d="M6 1v10M1 6h10" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-muted">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
