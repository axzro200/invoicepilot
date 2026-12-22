import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, Suspense } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Lightbulb,
  ListChecks,
} from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { AffiliateBox } from "@/components/affiliate-box";
import { CtaBand } from "@/components/cta-band";
import { GUIDES, getGuide } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `/guides/${guide.slug}`,
      publishedTime: guide.date,
      authors: [site.name],
      siteName: site.name,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: guide.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: ["/og.png"],
    },
  };
}

function GuideShell() {
  return (
    <div className="border-b border-line bg-paper/50">
      <div className="mx-auto max-w-5xl px-5 pb-12 pt-10 sm:px-8 sm:pb-14 sm:pt-14">
        <div className="h-3 w-24 animate-pulse rounded-full bg-line" />
        <div className="mt-6 h-10 w-3/4 animate-pulse rounded-lg bg-line/80" />
        <div className="mt-4 h-4 w-56 animate-pulse rounded-full bg-line/70" />
      </div>
    </div>
  );
}

export default function GuidePage(props: PageProps<"/guides/[slug]">) {
  return (
    <Suspense fallback={<GuideShell />}>
      <GuideBody {...props} />
    </Suspense>
  );
}

async function GuideBody({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = GUIDES.filter((item) => item.slug !== guide.slug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    dateModified: guide.date,
    inLanguage: "en",
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/guides/${guide.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="border-b border-line bg-paper/50">
        <div className="mx-auto max-w-5xl px-5 pb-12 pt-10 sm:px-8 sm:pb-14 sm:pt-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted">
            <Link href="/guides" className="transition hover:text-ink">
              Guides
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink/70">{guide.category}</span>
          </nav>

          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-[3rem]">
            {guide.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-dark">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} />
              {guide.readTime}
            </span>
            <span>Updated {guide.dateLabel}</span>
            <span>By the {site.name} team</span>
          </div>

          <div className="mt-7 max-w-3xl space-y-4">
            {guide.intro.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-ink/75">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            {guide.sections.map((section, index) => (
              <Fragment key={section.heading}>
                <section
                  id={`section-${index + 1}`}
                  className="mt-10 scroll-mt-24 first:mt-0"
                >
                  <h2 className="font-display text-[1.7rem] font-semibold leading-tight tracking-tight text-ink">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-4 text-[15.5px] leading-[1.75] text-ink/80"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-[15px] leading-relaxed text-ink/80"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.tip && (
                    <aside className="mt-5 flex gap-3 rounded-xl border border-accent/15 bg-accent-soft/60 p-4">
                      <Lightbulb size={18} className="mt-0.5 shrink-0 text-accent" />
                      <p className="text-sm leading-relaxed text-ink/80">
                        <strong className="font-semibold text-ink">Tip: </strong>
                        {section.tip}
                      </p>
                    </aside>
                  )}
                </section>

                {index === 1 ? <AdSlot className="my-12" /> : null}
              </Fragment>
            ))}

            {guide.checklist && (
              <section
                id="checklist"
                className="mt-12 scroll-mt-24 rounded-2xl border border-line bg-paper p-6 sm:p-7"
              >
                <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-ink">
                  <ListChecks size={22} className="text-accent" />
                  {guide.checklist.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {guide.checklist.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink/80"
                    >
                      <Check
                        size={16}
                        strokeWidth={2.5}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-ink p-6 text-cream sm:flex-row sm:items-center sm:p-7">
              <div>
                <p className="font-display text-xl font-semibold">
                  Put it into practice
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/65">
                  Make a clean, professional invoice with InvoicePilot — free,
                  private and no signup.
                </p>
              </div>
              <Link
                href="/invoice"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white"
              >
                Create a free invoice
                <ArrowRight size={15} />
              </Link>
            </div>

            <AffiliateBox />
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-line bg-paper p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                On this page
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {guide.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}`}
                      className="block leading-snug text-ink/70 transition hover:text-accent-dark"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                {guide.checklist && (
                  <li>
                    <a
                      href="#checklist"
                      className="block leading-snug text-ink/70 transition hover:text-accent-dark"
                    >
                      {guide.checklist.title}
                    </a>
                  </li>
                )}
              </ul>
              <Link
                href="/invoice"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark"
              >
                Try the invoice generator
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>
        </div>

        {/* Related guides */}
        <section className="mt-16 border-t border-line pt-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Keep reading
            </h2>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-dark"
            >
              <ArrowLeft size={14} />
              All guides
            </Link>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/guides/${item.slug}`}
                className="group rounded-2xl border border-line bg-paper p-6 transition hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_20px_44px_-30px_rgba(20,32,28,0.4)]"
              >
                <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-dark">
                  {item.category}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-ink">
                  {item.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Read guide
                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <CtaBand />
    </>
  );
}
