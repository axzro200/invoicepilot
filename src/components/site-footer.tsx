import Link from "next/link";
import { GUIDES } from "@/lib/content";
import { site } from "@/lib/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-ink/10 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Free, private invoice software for freelancers and small
              studios. Your data stays in your browser — we never see your
              invoices.
            </p>
            <p className="mt-4 text-xs text-cream/40">
              Questions?{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-cream/70 underline underline-offset-4 hover:text-cream"
              >
                {site.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/40">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              <li>
                <Link href="/invoice" className="transition hover:text-cream">
                  Invoice generator
                </Link>
              </li>
              <li>
                <Link href="/templates" className="transition hover:text-cream">
                  Invoice templates
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="transition hover:text-cream">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/40">
              Guides
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              {GUIDES.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="transition hover:text-cream"
                  >
                    {guide.title.split(":")[0].split("(")[0].trim()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/40">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              <li>
                <Link href="/privacy" className="transition hover:text-cream">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-cream">
                  Terms of use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>Made for freelancers who would rather be working.</p>
        </div>
      </div>
    </footer>
  );
}
