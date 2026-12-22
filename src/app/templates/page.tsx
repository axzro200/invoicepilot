import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { CtaBand } from "@/components/cta-band";
import { InvoicePreview } from "@/components/invoice-preview";
import { formatMoney } from "@/lib/currencies";
import { DEMO_INVOICE } from "@/lib/invoice";
import { PRESETS, PRESET_LIST } from "@/lib/presets";
import type { Invoice, TemplateId } from "@/lib/types";

export const metadata: Metadata = {
  title: "Free Invoice Templates — Classic, Modern & Minimal",
  description:
    "Browse three free, print-ready invoice templates and six profession presets for designers, developers, consultants, writers, tutors and photographers. Customise any template in your browser.",
  alternates: { canonical: "/templates" },
  openGraph: {
    title: "Free Invoice Templates — Classic, Modern & Minimal",
    description:
      "Three print-ready invoice templates and six profession presets. Free to customise and download as a PDF.",
    url: "/templates",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "InvoicePilot templates" }],
  },
};

interface TemplateInfo {
  id: TemplateId;
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  preview: Invoice;
}

const TEMPLATES: TemplateInfo[] = [
  {
    id: "classic",
    name: "Classic",
    tagline: "Timeless, trustworthy, traditional.",
    description:
      "A warm serif title, strong accent hairlines and a familiar layout that finance teams recognise instantly. It feels established without looking dated.",
    bestFor:
      "Consultants, agencies, accountants and established studios who want to project reliability.",
    preview: { ...DEMO_INVOICE, template: "classic", accent: "#0f7a5f" },
  },
  {
    id: "modern",
    name: "Modern",
    tagline: "Bold, colourful, contemporary.",
    description:
      "A full-width accent bar, soft-tinted panels for the client details and total, and a confident sans-serif invoice label. Your brand colour does the heavy lifting.",
    bestFor:
      "Designers, developers, creative studios and any freelancer with a strong visual identity.",
    preview: {
      ...DEMO_INVOICE,
      template: "modern",
      accent: "#1f3a5f",
      items: DEMO_INVOICE.items.slice(0, 2),
      notes: "Final source files are included with this invoice. Thank you!",
    },
  },
  {
    id: "minimal",
    name: "Minimal",
    tagline: "Quiet, editorial, monochrome.",
    description:
      "Wide-tracked lettering, generous spacing and no colour at all. The invoice gets out of the way so your work — and the numbers — take centre stage.",
    bestFor:
      "Writers, photographers, architects and premium service brands selling restraint.",
    preview: {
      ...DEMO_INVOICE,
      template: "minimal",
      accent: "#1c2226",
      sender: {
        ...DEMO_INVOICE.sender,
        name: "Maya Chen",
        website: "mayachen.studio",
      },
      items: DEMO_INVOICE.items.slice(0, 2),
    },
  },
];

export default function TemplatesPage() {
  return (
    <>
      <section className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Templates & presets
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-[3.25rem]">
            Invoice templates that look like you tried — without the effort.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Choose one of three print-ready designs, add your details once and
            reuse it forever. Every template is free, customisable in your
            browser and outputs a crisp A4 PDF.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70">
            {["A4 print-ready", "Automatic totals & tax", "37 currencies", "No watermark on preview"].map(
              (point) => (
                <span key={point} className="inline-flex items-center gap-2">
                  <Check size={15} strokeWidth={2.5} className="text-accent" />
                  {point}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="mx-auto max-w-7xl space-y-16 px-5 py-16 sm:px-8 sm:py-20">
        {TEMPLATES.map((template, index) => (
          <article
            key={template.id}
            className={`grid items-center gap-8 lg:gap-14 ${
              index % 2 === 1 ? "lg:grid-cols-[0.9fr_1.1fr]" : "lg:grid-cols-[1.1fr_0.9fr]"
            }`}
          >
            <div
              className={`overflow-hidden rounded-2xl border border-line bg-white p-2.5 shadow-[0_30px_70px_-42px_rgba(20,32,28,0.5)] sm:p-3.5 ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <div className="overflow-hidden rounded-xl border border-line/70">
                <InvoicePreview invoice={template.preview} isPro />
              </div>
            </div>

            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Template {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
                {template.name}
              </h2>
              <p className="mt-1 text-lg text-ink/75">{template.tagline}</p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {template.description}
              </p>
              <p className="mt-4 rounded-xl bg-paper px-4 py-3 text-sm leading-relaxed text-ink/75">
                <span className="font-semibold text-ink">Best for: </span>
                {template.bestFor}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/invoice?template=${template.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark"
                >
                  Use the {template.name} template
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <AdSlot />
      </div>

      {/* Presets */}
      <section className="border-y border-line bg-paper/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Profession presets
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.5rem] sm:leading-[1.1]">
              Start with a preset written for your kind of work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Each preset fills in a realistic line item, payment terms and
              notes for your profession. Change anything you like — the rates
              are just sensible starting points.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRESET_LIST.map((preset) => (
              <div
                key={preset.id}
                className="flex flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-32px_rgba(20,32,28,0.4)]"
              >
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {preset.label}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                  {preset.blurb}
                </p>
                <div className="mt-4 rounded-xl bg-cream px-3.5 py-3 text-xs leading-relaxed text-ink/75">
                  <span className="block font-medium text-ink">
                    {preset.item.description}
                  </span>
                  <span className="mt-1 block tabular-nums text-muted">
                    {preset.item.quantity} ×{" "}
                    {formatMoney(preset.item.rate, "USD")}
                  </span>
                </div>
                <Link
                  href={`/invoice?preset=${preset.id}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-accent-dark"
                >
                  Use the {PRESETS[preset.id].label} preset
                  <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
