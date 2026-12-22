import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const POINTS = [
  "No account needed",
  "Unlimited free invoices",
  "Your data never leaves your browser",
];

export function CtaBand() {
  return (
    <section className="no-print relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden="true"
        className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_65%_70%_at_50%_50%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#86d5bd]">
          Ready when you are
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          Send your next invoice in under two minutes.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/65">
          Start with a blank page or a profession preset. No signup, no credit
          card, no software to install.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/invoice"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-ink shadow-lg transition hover:bg-white"
          >
            Create your free invoice
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/templates"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-6 py-3.5 text-sm font-semibold text-cream transition hover:border-cream/40 hover:bg-cream/5"
          >
            Browse templates
          </Link>
        </div>
        <ul className="mt-8 flex flex-col items-center justify-center gap-2 text-xs text-cream/55 sm:flex-row sm:gap-6">
          {POINTS.map((point) => (
            <li key={point} className="flex items-center gap-1.5">
              <Check size={14} className="text-[#86d5bd]" strokeWidth={2.5} />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
