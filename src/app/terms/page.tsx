import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply when you use InvoicePilot's free invoice generator and optional Pro upgrade.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "December 22, 2026";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        Legal
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Terms of use
      </h1>
      <p className="mt-3 text-sm text-muted">Last updated: {UPDATED}</p>

      <div className="mt-10 space-y-10 text-[15px] leading-[1.75] text-ink/80">
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            1. Acceptance
          </h2>
          <p className="mt-3">
            By using InvoicePilot (the &ldquo;Service&rdquo;), you agree to
            these terms. If you do not agree, please do not use the Service.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            2. The Service
          </h2>
          <p className="mt-3">
            InvoicePilot is a browser-based tool that helps you create
            invoices and save them as PDF files. The free version can be used
            at no cost. Pro is an optional one-time purchase that removes the
            InvoicePilot credit from invoices and unlocks logo upload and
            custom brand colours.
          </p>
          <p className="mt-3">
            InvoicePilot is an invoice-creation tool only. We do not provide
            accounting, bookkeeping, tax, legal or payment-processing services,
            and we do not verify or collect the invoices you create. You are
            responsible for the content, accuracy, legality and tax compliance
            of the invoices you issue.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            3. Your data and your device
          </h2>
          <p className="mt-3">
            Invoice drafts are stored in your browser&apos;s local storage on
            your own device. You are responsible for keeping backups of any
            invoice you need — for example by saving the downloaded PDF.
            Clearing your browser data, changing devices or using a different
            browser may remove or hide your saved draft. We are not liable for
            lost drafts or PDFs.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            4. Pro licenses and payments
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              Pro is sold as a one-time purchase and unlocks the Pro features
              in the browser where it is activated.
            </li>
            <li>
              Payments are processed by our third-party checkout partner. Their
              terms and privacy policy apply to the payment transaction.
            </li>
            <li>
              You may activate your license on browsers and devices that you
              personally use. You may not share, publish, resell or
              redistribute license keys.
            </li>
            <li>
              If Pro does not work as described, email {site.email} within 14
              days of purchase for a full refund.
            </li>
            <li>
              We may update or improve Pro features over time, but we will not
              remove the core features you paid for.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            5. Acceptable use
          </h2>
          <p className="mt-3">You agree not to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Use the Service for fraudulent, deceptive or unlawful invoices or activity.</li>
            <li>Attempt to break, overload, scrape or reverse-engineer the Service or bypass Pro features.</li>
            <li>Resell or redistribute the Service or its templates as your own product.</li>
            <li>Upload logos or content you do not have the right to use.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            6. Intellectual property
          </h2>
          <p className="mt-3">
            The InvoicePilot name, website, templates and underlying code are
            owned by us or our licensors. Invoices you create with the Service
            belong to you. These terms do not grant you any right to use our
            branding except as part of the Service&apos;s normal output.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            7. Third-party links
          </h2>
          <p className="mt-3">
            The Service may link to third-party websites or tools, including
            via affiliate links. We are not responsible for their content,
            products or practices. Some of these links may earn us a commission
            at no extra cost to you.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            8. Disclaimer and limitation of liability
          </h2>
          <p className="mt-3">
            The Service is provided &ldquo;as is&rdquo; and &ldquo;as
            available&rdquo;, without warranties of any kind, express or
            implied, including fitness for a particular purpose. To the fullest
            extent permitted by law, we will not be liable for any indirect,
            incidental or consequential damages, or for lost profits, revenue,
            data or business opportunities arising from your use of the
            Service. Our total liability for any claim relating to the Service
            is limited to the amount you paid us in the twelve months before
            the claim (or USD $19 if you use the free version).
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            9. Changes and termination
          </h2>
          <p className="mt-3">
            We may modify, suspend or discontinue the Service or these terms
            at any time. If we make material changes to these terms, we will
            update the date above. Continued use after changes means you accept
            the updated terms.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            10. Contact
          </h2>
          <p className="mt-3">
            Questions about these terms? Email{" "}
            <a
              className="font-medium text-accent underline underline-offset-4"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            .
          </p>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap gap-4 border-t border-line pt-6 text-sm font-semibold">
        <Link href="/privacy" className="text-accent hover:text-accent-dark">
          Privacy policy →
        </Link>
        <Link href="/invoice" className="text-accent hover:text-accent-dark">
          Open the invoice generator →
        </Link>
      </div>
    </div>
  );
}
