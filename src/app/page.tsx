import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Calculator,
  Camera,
  Check,
  Code2,
  Crown,
  Feather,
  Globe2,
  GraduationCap,
  LayoutTemplate,
  PenTool,
  Save,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { HeroPreview } from "@/components/hero-preview";
import { InvoicePreview } from "@/components/invoice-preview";
import { GUIDES } from "@/lib/content";
import { DEMO_INVOICE } from "@/lib/invoice";
import { site } from "@/lib/site";
import type { Invoice, TemplateId } from "@/lib/types";

const PROFESSIONS = [
  {
    icon: PenTool,
    label: "Designers",
    blurb: "Brand, logo and packaging projects",
    href: "/invoice?preset=designer",
  },
  {
    icon: Code2,
    label: "Developers",
    blurb: "Website builds, retainers and maintenance",
    href: "/invoice?preset=developer",
  },
  {
    icon: Briefcase,
    label: "Consultants",
    blurb: "Workshops, strategy and advisory time",
    href: "/invoice?preset=consultant",
  },
  {
    icon: Feather,
    label: "Writers",
    blurb: "Articles, copywriting and content",
    href: "/invoice?preset=writer",
  },
  {
    icon: GraduationCap,
    label: "Tutors",
    blurb: "Lessons, coaching and packages",
    href: "/invoice?preset=tutor",
  },
  {
    icon: Camera,
    label: "Photographers",
    blurb: "Shoots, editing and licensing",
    href: "/invoice?preset=photographer",
  },
];

export const metadata: Metadata = {
  title: {
    absolute: "InvoicePilot — Free Invoice Generator for Freelancers",
  },
  description:
    "Create a professional invoice in two minutes and download it as a PDF. Free forever, no signup, 3 templates, 37 currencies, automatic totals. Your data never leaves your browser.",
  alternates: { canonical: "/" },
};

const STEPS = [
  {
    number: "01",
    title: "Add your details",
    text: "Type your business info and your client's billing details. InvoicePilot keeps them on this device, ready for next time.",
  },
  {
    number: "02",
    title: "Fill in the work",
    text: "Add line items with quantity and rate. Discounts, tax and totals are calculated automatically as you type.",
  },
  {
    number: "03",
    title: "Download and send",
    text: "Pick a template, hit Download PDF and save a print-ready A4 invoice. Attach it to an email and you're done.",
  },
];

const FEATURES = [
  {
    icon: LayoutTemplate,
    title: "Three print-ready designs",
    text: "Classic, Modern and Minimal templates with a brand colour that updates live as you pick it.",
  },
  {
    icon: Calculator,
    title: "Totals that do the math",
    text: "Line amounts, percentage or fixed discounts and tax are calculated automatically — no spreadsheet required.",
  },
  {
    icon: Globe2,
    title: "37 currencies",
    text: "Bill clients in USD, EUR, GBP, INR, AUD and more, with symbols and formatting handled for you.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    text: "Your invoice draft lives in your browser's local storage. Nothing is uploaded to a server — ever.",
  },
  {
    icon: Save,
    title: "Autosave built in",
    text: "Close the tab and come back later. Your details and line items are right where you left them.",
  },
  {
    icon: Crown,
    title: "Optional Pro branding",
    text: "For $19 once, remove the footer credit, add your logo and use any custom brand colour.",
  },
];

const SHOWCASE: {
  id: TemplateId;
  name: string;
  blurb: string;
  preview: Invoice;
}[] = [
  {
    id: "classic",
    name: "Classic",
    blurb:
      "Warm serif title, strong hairlines and a traditional layout. Best for consultants, agencies and established studios.",
    preview: { ...DEMO_INVOICE, template: "classic", accent: "#0f7a5f" },
  },
  {
    id: "modern",
    name: "Modern",
    blurb:
      "A bold accent bar, soft-tinted panels and a tinted total box. Best for designers, developers and creative studios.",
    preview: { ...DEMO_INVOICE, template: "modern", accent: "#1f3a5f" },
  },
  {
    id: "minimal",
    name: "Minimal",
    blurb:
      "Monochrome typography with generous spacing and zero decoration. Best for writers, photographers and premium brands.",
    preview: { ...DEMO_INVOICE, template: "minimal", accent: "#1c2226" },
  },
];

const FREE_FEATURES = [
  "Unlimited invoices, forever",
  "3 print-ready templates",
  "Tax, discounts & 37 currencies",
  "Autosave in your browser",
  "No account, no email required",
];

const PRO_FEATURES = [
  "Everything in Free",
  "No InvoicePilot watermark",
  "Your logo on every invoice",
  "Any custom brand colour",
  "One-time payment, lifetime updates",
];

const FAQS = [
  {
    q: "Is InvoicePilot really free?",
    a: "Yes. You can create and download unlimited invoices with every template, currency, tax and discount option at no cost. The free version includes a small InvoicePilot credit at the bottom of the invoice. Pro is a one-time $19 upgrade that removes it and unlocks your logo, custom brand colours and priority support.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. There is no signup and no email required. Open the invoice generator and start typing — your draft is saved automatically in your browser.",
  },
  {
    q: "Where is my invoice data stored?",
    a: "In your browser's local storage on your own device. InvoicePilot does not upload, transmit or sell your invoice data. Clearing your browser data removes the saved draft, so download your PDF copies when you finish.",
  },
  {
    q: "How do I download my invoice as a PDF?",
    a: 'Click Download PDF. InvoicePilot opens your browser\'s print dialog with a clean A4 page. Choose "Save as PDF" as the destination and save the file — it is ready to email to your client.',
  },
  {
    q: "Can I add tax and discounts?",
    a: "Yes. Choose a percentage or fixed discount, set your own tax label (such as VAT, GST or Sales tax) and enter the rate. The subtotal, discount, tax and total due are shown separately on the invoice.",
  },
  {
    q: "What do I get with Pro?",
    a: "Pro removes the InvoicePilot credit from the bottom of your invoices, lets you upload your logo and pick any custom brand colour, and includes priority email support. It is a one-time payment of $19 — no subscription.",
  },
  {
    q: "Is InvoicePilot suitable for my business?",
    a: "It works for freelancers, contractors, consultants and small businesses that invoice clients directly. InvoicePilot is an invoice-creation tool and does not provide accounting, tax or legal advice — check your local invoicing and tax requirements.",
  },
];

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function HomePage() {
  const softwareLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    url: site.url,
    description: site.description,
    offers: [
      { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Free" },
      {
        "@type": "Offer",
        price: String(site.pro.price),
        priceCurrency: "USD",
        name: "Pro (one-time)",
      },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <JsonLd data={softwareLd} />
      <JsonLd data={faqLd} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="bg-dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-accent-soft opacity-80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-64 h-72 w-72 rounded-full bg-gold-soft opacity-70 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:gap-12 lg:pb-28 lg:pt-16">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-accent/20 bg-accent-soft/70 px-3.5 py-1.5 text-xs font-semibold text-accent-dark">
              <Sparkles size={13} />
              Free forever for the essentials · No signup
            </span>

            <h1 className="mt-6 font-display text-[2.85rem] font-semibold leading-[1.03] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.15rem]">
              Make an invoice that{" "}
              <span className="relative inline-block whitespace-nowrap text-accent">
                gets you paid.
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-accent/35 sm:-bottom-2"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9C60 2 150 2 298 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              InvoicePilot is a free invoice generator for freelancers who
              would rather be working. Add your line items, pick a style and
              download a print-ready PDF in under two minutes.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/invoice"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(15,122,95,0.7)] transition hover:bg-accent-dark"
              >
                Create a free invoice
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/70 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-ink/30 hover:bg-white"
              >
                See the templates
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-ink/70">
              {[
                "No signup",
                "Unlimited invoices",
                "37 currencies",
                "Data stays on your device",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Check size={15} strokeWidth={2.5} className="text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive preview */}
          <HeroPreview />
        </div>

        {/* Stats strip */}
        <div className="relative border-y border-line bg-paper/60">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-line px-5 sm:px-8 md:grid-cols-4 md:divide-x">
            {[
              ["2 min", "From blank page to PDF"],
              ["3", "Print-ready templates"],
              ["37", "Currencies supported"],
              ["$0", "To create unlimited invoices"],
            ].map(([value, label]) => (
              <div key={label} className="px-2 py-6 text-center md:py-7">
                <div className="font-display text-3xl font-semibold text-ink">
                  {value}
                </div>
                <div className="mt-1 text-xs text-muted">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            How it works
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">
            From blank page to sent invoice in three steps
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            No onboarding, no templates to wrestle with, no account to verify.
            Just the few fields a proper invoice actually needs.
          </p>
        </div>

        <ol className="reveal-soft mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="group relative overflow-hidden rounded-2xl border border-line bg-paper p-7 transition hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-[0_20px_44px_-28px_rgba(20,32,28,0.35)]"
            >
              <div
                aria-hidden="true"
                className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent-soft/70 opacity-0 blur-2xl transition duration-300 group-hover:opacity-100"
              />
              <span className="relative font-display text-5xl font-semibold leading-none tracking-tight text-accent/30">
                {step.number}
              </span>
              <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Features */}
      <section className="border-y border-line bg-paper/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="reveal max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Why InvoicePilot
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">
                Everything you need to bill like a pro
              </h2>
            </div>
            <Link
              href="/invoice"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark"
            >
              Try the generator
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="reveal-soft mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_26px_54px_-34px_rgba(20,32,28,0.45)]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent-dark transition duration-300 group-hover:bg-accent group-hover:text-white">
                  <feature.icon size={20} />
                </span>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates showcase */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="reveal max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Templates
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">
              Three styles. One that feels like you.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every template prints on A4 with crisp typography and automatic
              page breaks. Switch templates at any time without losing your
              data.
            </p>
          </div>
          <Link
            href="/templates"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark"
          >
            Compare templates
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="reveal-soft mt-12 grid gap-6 lg:grid-cols-3">
          {SHOWCASE.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <div className="overflow-hidden rounded-2xl border border-line bg-white p-3 shadow-[0_24px_50px_-34px_rgba(20,32,28,0.4)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-32px_rgba(20,32,28,0.45)]">
                <div className="overflow-hidden rounded-xl">
                  <InvoicePreview invoice={item.preview} isPro />
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.blurb}
                  </p>
                </div>
                <Link
                  href={`/invoice?template=${item.id}`}
                  aria-label={`Use the ${item.name} template`}
                  className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                >
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Professions */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-2 sm:px-8 sm:pb-24">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Built for your kind of work
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">
              Start from a preset written for your profession
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Each preset fills in a realistic line item, payment terms and
              notes for your trade. Change anything you like — the rates are
              just sensible starting points.
            </p>
          </div>
          <Link
            href="/templates"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark"
          >
            See all presets
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="reveal-soft mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFESSIONS.map((profession) => (
            <Link
              key={profession.label}
              href={profession.href}
              className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_20px_44px_-30px_rgba(20,32,28,0.4)]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-dark transition duration-300 group-hover:bg-accent group-hover:text-white">
                <profession.icon size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">
                  {profession.label}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                  {profession.blurb}
                </span>
              </span>
              <ArrowRight
                size={16}
                className="shrink-0 text-muted/70 transition group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="relative overflow-hidden border-y border-line bg-paper/60">
        <div
          aria-hidden="true"
          className="bg-dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Pricing
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">
              Free to use. Pro if you want it to be 100% yours.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              No subscriptions, no per-invoice fees and no surprises. Pay once
              only if you want to remove the footer credit and brand your
              invoices.
            </p>
          </div>

          <div className="reveal-soft mt-12 grid gap-5 md:grid-cols-2">
            <div className="flex flex-col rounded-3xl border border-line bg-white p-7 shadow-[0_20px_50px_-38px_rgba(20,32,28,0.4)] sm:p-8">
              <h3 className="text-lg font-semibold text-ink">Free</h3>
              <p className="mt-1 text-sm text-muted">
                Everything you need to send professional invoices.
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl font-semibold text-ink">
                  $0
                </span>
                <span className="text-sm text-muted">forever</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {FREE_FEATURES.map((feature) => (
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
              </ul>
              <Link
                href="/invoice"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink transition hover:border-ink/35 hover:bg-cream"
              >
                Start invoicing free
              </Link>
            </div>

            <div className="relative flex flex-col overflow-hidden rounded-3xl border border-accent/25 bg-ink p-7 text-cream shadow-[0_28px_60px_-34px_rgba(15,122,95,0.8)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/40 blur-3xl"
              />
              <div className="relative flex items-center justify-between">
                <h3 className="text-lg font-semibold">Pro</h3>
                <span className="rounded-full bg-gold-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold">
                  One-time
                </span>
              </div>
              <p className="relative mt-1 text-sm text-cream/65">
                For freelancers who want invoices that look 100% theirs.
              </p>
              <div className="relative mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl font-semibold">
                  {site.pro.priceLabel}
                </span>
                <span className="text-sm text-cream/60">once, not per month</span>
              </div>
              <ul className="relative mt-6 flex-1 space-y-3">
                {PRO_FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-cream/85"
                  >
                    <Check
                      size={16}
                      strokeWidth={2.5}
                      className="mt-0.5 shrink-0 text-[#86d5bd]"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white"
              >
                See what&apos;s included
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            Prices in USD. Pro is a one-time purchase with lifetime updates and
            a 14-day money-back guarantee.
          </p>
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="reveal max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Free guides
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">
              Invoicing advice that actually gets you paid
            </h2>
          </div>
          <Link
            href="/guides"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark"
          >
            All guides
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="reveal-soft mt-12 grid gap-5 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-paper p-7 transition hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_24px_50px_-32px_rgba(20,32,28,0.4)]"
            >
              <span className="inline-flex w-fit rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-dark">
                {guide.category}
              </span>
              <h3 className="mt-4 font-display text-[1.45rem] font-semibold leading-snug tracking-tight text-ink">
                {guide.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {guide.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Read guide
                <ArrowRight
                  size={15}
                  className="transition group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-paper/60">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="reveal text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              FAQ
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">
              Questions, answered
            </h2>
          </div>

          <div className="reveal-soft mt-10 divide-y divide-line rounded-2xl border border-line bg-white px-5 sm:px-7">
            {FAQS.map((faq, index) => (
              <details key={faq.q} className="group py-5" open={index === 0}>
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
        </div>
      </section>

      <CtaBand />
    </>
  );
}
