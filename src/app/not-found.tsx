import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-32">
      <p className="font-display text-6xl font-semibold text-accent/30">404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink">
        This page seems to have been misfiled.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        The page you were looking for does not exist or has moved. The invoice
        generator is still where you left it, though.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink transition hover:border-ink/35 hover:bg-white"
        >
          Back to home
        </Link>
        <Link
          href="/invoice"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark"
        >
          Create a free invoice
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
