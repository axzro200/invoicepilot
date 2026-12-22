import { ArrowUpRight } from "lucide-react";
import { getAffiliateTools } from "@/lib/site";

/**
 * Recommended-tools box for guide pages. Outbound links become sponsored
 * automatically when the matching NEXT_PUBLIC_AFF_*_URL env vars are set.
 */
export function AffiliateBox() {
  const tools = getAffiliateTools();
  const hasAffiliate = tools.some((tool) => tool.isAffiliate);

  return (
    <aside className="no-print my-12 rounded-2xl border border-line bg-paper p-6 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
        Recommended tools
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
        Outgrown DIY invoicing?
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        InvoicePilot is perfect for sending clean invoices without an account.
        When you need bookkeeping, expenses, contracts or a client portal,
        these are the tools worth a look.
      </p>

      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {tools.map((tool) => (
          <li key={tool.key}>
            <a
              href={tool.url}
              target="_blank"
              rel={tool.isAffiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"}
              className="group flex h-full flex-col rounded-xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-ink">{tool.name}</span>
                <ArrowUpRight
                  size={16}
                  className="text-muted transition group-hover:text-accent"
                />
              </span>
              <span className="mt-1.5 text-xs leading-relaxed text-muted">
                {tool.blurb}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-[11px] leading-relaxed text-muted/80">
        {hasAffiliate
          ? "Some links above are affiliate links. If you sign up through them we may earn a commission at no extra cost to you — it helps keep InvoicePilot free."
          : "We only recommend tools we believe are genuinely useful. Link placement may be updated to affiliate links in future."}
      </p>
    </aside>
  );
}
