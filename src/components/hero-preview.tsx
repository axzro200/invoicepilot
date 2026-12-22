"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { formatMoney } from "@/lib/currencies";
import { DEMO_INVOICE, computeTotals } from "@/lib/invoice";
import type { TemplateId } from "@/lib/types";
import { InvoicePreview } from "./invoice-preview";

const OPTIONS: { id: TemplateId; name: string; accent: string }[] = [
  { id: "classic", name: "Classic", accent: "#0f7a5f" },
  { id: "modern", name: "Modern", accent: "#1f3a5f" },
  { id: "minimal", name: "Minimal", accent: "#1c2226" },
];

const DEMO_TOTAL = formatMoney(
  computeTotals(DEMO_INVOICE).total,
  DEMO_INVOICE.currency,
);

export function HeroPreview() {
  const [template, setTemplate] = useState<TemplateId>("classic");
  const option = OPTIONS.find((item) => item.id === template) ?? OPTIONS[0];
  const preview = { ...DEMO_INVOICE, template: option.id, accent: option.accent };

  return (
    <div className="relative mx-auto w-full max-w-[580px] pb-8">
      {/* Soft colour wash behind the document */}
      <div
        aria-hidden="true"
        className="absolute -inset-5 -z-10 rounded-[2.6rem] bg-gradient-to-br from-accent/20 via-accent-soft/70 to-gold-soft/80 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -inset-3 -z-10 rotate-2 rounded-[2rem] border border-accent/10 bg-white/40"
      />

      {/* Template switcher */}
      <div
        role="group"
        aria-label="Preview a template"
        className="relative z-10 mx-auto flex w-fit items-center gap-1 rounded-full border border-line bg-white/95 p-1 shadow-[0_10px_30px_-14px_rgba(20,32,28,0.35)] backdrop-blur"
      >
        {OPTIONS.map((item) => {
          const active = item.id === template;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setTemplate(item.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:px-5 sm:text-[13px] ${
                active
                  ? "bg-ink text-cream shadow-sm"
                  : "text-muted hover:bg-ink/[0.04] hover:text-ink"
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div className="relative mt-5">
        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_90px_-44px_rgba(20,32,28,0.5),0_2px_8px_rgba(20,32,28,0.05)]">
          <div className="flex items-center justify-between border-b border-line bg-paper px-4 py-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ef8f7c]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f0c36a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#84cda0]" />
            </div>
            <span className="text-[11px] font-medium tracking-wide text-muted">
              INV-0042 · due Nov 16
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-semibold text-accent-dark">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Autosaved
            </span>
          </div>

          <div key={template} className="hero-swap overflow-hidden">
            <InvoicePreview invoice={preview} isPro />
          </div>
        </div>

        {/* Total chip */}
        <div className="absolute -bottom-1 -left-2 flex -rotate-2 items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_18px_40px_-20px_rgba(20,32,28,0.45)] backdrop-blur sm:-left-5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
            <Check size={16} strokeWidth={2.5} />
          </span>
          <span>
            <span className="block text-xs font-semibold tabular-nums text-ink">
              Total due: {DEMO_TOTAL}
            </span>
            <span className="block text-[11px] text-muted">
              Calculated automatically
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
