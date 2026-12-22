"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  KeyRound,
  Loader2,
  Sparkles,
} from "lucide-react";
import { activateLicense, clearLicense } from "@/lib/license";
import { usePro } from "@/lib/pro";
import { site } from "@/lib/site";

const PRO_FEATURES = [
  "Remove the InvoicePilot watermark from every invoice",
  "Add your own logo to invoices",
  "Use any custom brand colour",
  "One-time payment — yours forever, no subscription",
  "Priority email support and all future updates",
];

interface ProPanelProps {
  onActivated?: () => void;
  showFeatures?: boolean;
}

export function ProPanel({ onActivated, showFeatures = true }: ProPanelProps) {
  const pro = usePro();
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{
    kind: "ok" | "error";
    text: string;
  } | null>(null);

  const checkoutReady = Boolean(site.pro.checkoutUrl);

  async function handleActivate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage(null);
    const result = await activateLicense(key);
    setBusy(false);
    if (result.ok) {
      setKey("");
      setMessage({
        kind: "ok",
        text: "You're in! Pro features are unlocked on this browser.",
      });
      onActivated?.();
    } else {
      setMessage({ kind: "error", text: result.message });
    }
  }

  if (pro) {
    return (
      <div>
        <div className="flex items-start gap-3 rounded-2xl border border-accent/25 bg-accent-soft/70 p-4">
          <BadgeCheck size={22} className="mt-0.5 shrink-0 text-accent" />
          <div>
            <p className="text-sm font-semibold text-ink">
              Pro is active on this browser
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink/70">
              The watermark is gone, and logo upload plus custom brand colours
              are unlocked in the invoice editor.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => clearLicense()}
          className="mt-4 text-xs font-medium text-muted underline underline-offset-4 transition hover:text-ink"
        >
          Remove license from this browser
        </button>
      </div>
    );
  }

  return (
    <div>
      {showFeatures && (
        <ul className="space-y-2.5">
          {PRO_FEATURES.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-sm text-ink/85">
              <Check
                size={16}
                strokeWidth={2.5}
                className="mt-0.5 shrink-0 text-accent"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      {checkoutReady ? (
        <a
          href={site.pro.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark"
        >
          Get Pro — {site.pro.priceLabel} once
          <ArrowUpRight size={16} />
        </a>
      ) : (
        <div className="mt-6">
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-accent/45 px-5 py-3.5 text-sm font-semibold text-white"
          >
            Get Pro — {site.pro.priceLabel} once
          </button>
          <p className="mt-2 text-center text-xs leading-relaxed text-muted">
            Checkout isn&apos;t connected yet. Set{" "}
            <code className="rounded bg-ink/5 px-1 py-0.5 font-mono text-[11px]">
              NEXT_PUBLIC_CHECKOUT_URL
            </code>{" "}
            to start selling.
          </p>
        </div>
      )}

      <p className="mt-2.5 text-center text-xs leading-relaxed text-muted">
        Secure checkout through our payment partner. Your license key arrives
        by email instantly.
      </p>

      <div className="mt-6 border-t border-line pt-5">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
          <KeyRound size={15} className="text-accent" />
          Already purchased?
        </p>
        <form onSubmit={handleActivate} className="mt-2.5 flex flex-col gap-2 sm:flex-row">
          <input
            value={key}
            onChange={(event) => setKey(event.target.value)}
            placeholder="Paste your license key"
            aria-label="License key"
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
          <button
            type="submit"
            disabled={busy || !key.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/85 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {busy ? <Loader2 size={15} className="animate-spin" /> : null}
            Activate
          </button>
        </form>
        {message && (
          <p
            role="status"
            className={`mt-2 text-xs leading-relaxed ${
              message.kind === "error" ? "text-red-700" : "text-accent-dark"
            }`}
          >
            {message.text}
          </p>
        )}
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <Sparkles size={12} />
          Your license is stored only in this browser.
        </p>
      </div>
    </div>
  );
}
