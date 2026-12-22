import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How InvoicePilot handles your data: your invoices never leave your browser, and we only collect what is needed to run the site and process Pro purchases.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 22, 2026";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        Legal
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Privacy policy
      </h1>
      <p className="mt-3 text-sm text-muted">Last updated: {UPDATED}</p>

      <div className="mt-8 rounded-2xl border border-accent/20 bg-accent-soft/50 p-5 text-[15px] leading-relaxed text-ink/85">
        <strong className="font-semibold text-ink">
          The short version:
        </strong>{" "}
        InvoicePilot runs entirely in your browser. The invoices you create,
        your clients&apos; details and any uploaded logo are stored only in
        your browser&apos;s local storage and are never sent to our servers.
        We do not have an account system because we do not need one.
      </div>

      <div className="mt-10 space-y-10 text-[15px] leading-[1.75] text-ink/80">
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            1. Who we are
          </h2>
          <p className="mt-3">
            InvoicePilot (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates this
            website, a free invoice generator for freelancers and small
            businesses. For privacy questions you can reach us at{" "}
            <a
              className="font-medium text-accent underline underline-offset-4"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            2. Data you enter into the invoice generator
          </h2>
          <p className="mt-3">
            The names, addresses, emails, payment details, line items, notes
            and optional logo you enter are saved in your browser&apos;s local
            storage on your own device so your draft is there when you return.
            This information is not transmitted to us and is not stored on our
            servers. You can remove it at any time by clearing your browser
            storage or using a private window.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            3. Information we do receive
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-semibold text-ink">
                Technical and usage data.
              </strong>{" "}
              Like most websites, our hosting provider may record standard
              server logs such as your IP address, browser type, the pages you
              visit and timestamps, to keep the site secure and reliable.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Purchase information.
              </strong>{" "}
              If you buy Pro, the payment is handled by our checkout partner
              (for example Lemon Squeezy or Gumroad). They process your payment
              details; we receive your email address, order reference and
              license key status so we can deliver and support your license.
              We never see your full card number.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Support emails.
              </strong>{" "}
              If you contact us, we receive your email address and whatever you
              include in your message.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Advertising and analytics.
              </strong>{" "}
              If we display ads or use privacy-friendly analytics, those
              providers may set cookies or use similar technologies as
              described in section 5.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            4. How we use information
          </h2>
          <p className="mt-3">
            We use the limited information described above to operate and
            secure the website, deliver and verify Pro licenses, provide
            support, process refunds, comply with legal obligations and — only
            where permitted — understand at a high level how the site is used
            so we can improve it. We do not sell your personal information.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            5. Cookies, local storage and third parties
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-semibold text-ink">Local storage.</strong>{" "}
              We use your browser&apos;s local storage for your invoice draft
              and for your Pro license status. This is essential to how the
              product works.
            </li>
            <li>
              <strong className="font-semibold text-ink">Advertising.</strong>{" "}
              If advertising is enabled, third-party vendors including Google
              may use cookies to serve ads based on your prior visits to this
              or other websites. You can opt out of personalised advertising
              in Google&apos;s Ads Settings or at aboutads.info.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Affiliate links.
              </strong>{" "}
              Some outbound links to recommended tools may be affiliate links.
              When you click one, the destination site or affiliate network may
              set a cookie to attribute a referral. Those sites have their own
              privacy policies.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Checkout and license verification.
              </strong>{" "}
              Our checkout partner processes payments, and license keys are
              verified with that partner when you activate Pro.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            6. Data retention
          </h2>
          <p className="mt-3">
            Invoice drafts stay on your device until you clear them or your
            browser storage. Server logs are kept for a limited period as
            needed for security and operations. Purchase records are kept as
            long as required for accounting, tax and license administration.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            7. Your rights
          </h2>
          <p className="mt-3">
            Depending on where you live, you may have the right to access,
            correct, delete or restrict the processing of your personal
            information, or to object to certain processing. Because we hold
            very little information about you, the fastest way to exercise
            these rights is usually to clear your browser storage and, for
            purchase records, email us at {site.email}. You can also complain
            to your local data protection authority.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            8. Children
          </h2>
          <p className="mt-3">
            InvoicePilot is a business tool and is not directed at children
            under 16. We do not knowingly collect personal information from
            children.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            9. Changes to this policy
          </h2>
          <p className="mt-3">
            We may update this policy as the product evolves. We will change
            the &ldquo;last updated&rdquo; date above and, for significant
            changes, highlight them on the site.
          </p>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap gap-4 border-t border-line pt-6 text-sm font-semibold">
        <Link href="/terms" className="text-accent hover:text-accent-dark">
          Terms of use →
        </Link>
        <Link href="/invoice" className="text-accent hover:text-accent-dark">
          Open the invoice generator →
        </Link>
      </div>
    </div>
  );
}
