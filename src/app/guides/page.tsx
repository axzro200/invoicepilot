import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { AffiliateBox } from "@/components/affiliate-box";
import { CtaBand } from "@/components/cta-band";
import { GUIDES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Invoicing Guides for Freelancers — Get Paid on Time",
  description:
    "Practical guides on freelance invoicing: how to write an invoice that gets paid, what payment terms like Net 30 really mean, and the essentials every invoice needs.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Invoicing Guides for Freelancers — Get Paid on Time",
    description:
      "Practical, no-fluff guides on freelance invoicing, payment terms and getting paid faster.",
    url: "/guides",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "InvoicePilot invoicing guides" }],
  },
};

export default function GuidesPage() {
  return (
    <>
      <section className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Free guides
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-[3.25rem]">
            Invoicing advice that actually gets you paid.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Short, practical guides for freelancers and small studios — written
            from the perspective of someone who has chased a few late invoices
            in their time. No jargon, no fluff.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col rounded-2xl border border-line bg-paper p-7 transition hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_24px_50px_-32px_rgba(20,32,28,0.4)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-dark">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Clock size={13} />
                  {guide.readTime}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-ink">
                <Link href={`/guides/${guide.slug}`} className="hover:text-accent-dark">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {guide.description}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <span className="text-xs text-muted">{guide.dateLabel}</span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-dark"
                >
                  Read guide
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto max-w-3xl">
          <AdSlot className="my-14" />
        </div>

        <div className="mx-auto max-w-4xl">
          <AffiliateBox />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
