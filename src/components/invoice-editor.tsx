"use client";

import { useEffect, useRef, useState } from "react";
import type {
  ChangeEvent,
  InputHTMLAttributes,
  ReactNode,
} from "react";
import {
  Check,
  Download,
  Eye,
  FilePlus2,
  Lock,
  PencilLine,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { CURRENCIES, formatMoney } from "@/lib/currencies";
import {
  ACCENT_SWATCHES,
  EMPTY_INVOICE,
  computeTotals,
  createDatedInvoice,
  isTemplateId,
  lineAmount,
  loadStoredInvoice,
  makeId,
  nextInvoiceNumber,
  saveStoredInvoice,
} from "@/lib/invoice";
import { PRESETS, PRESET_LIST, isPresetId } from "@/lib/presets";
import type { PresetId } from "@/lib/presets";
import { usePro } from "@/lib/pro";
import { site } from "@/lib/site";
import type {
  DiscountType,
  Invoice,
  LineItem,
  Sender,
  TemplateId,
} from "@/lib/types";
import { InvoicePreview } from "./invoice-preview";
import { ProPanel } from "./pro-panel";

const INPUT =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink shadow-[0_1px_0_rgba(20,32,28,0.02)] outline-none transition placeholder:text-ink/30 focus:border-accent focus:ring-2 focus:ring-accent/15";
const LABEL = "mb-1.5 block text-xs font-medium text-muted";

const TEMPLATES: { id: TemplateId; name: string; blurb: string }[] = [
  { id: "classic", name: "Classic", blurb: "Timeless serif" },
  { id: "modern", name: "Modern", blurb: "Bold accent" },
  { id: "minimal", name: "Minimal", blurb: "Quiet & clean" },
];

const ITEM_GRID =
  "sm:grid-cols-[minmax(0,1fr)_64px_96px_88px_32px] sm:items-center sm:gap-2";

function Field({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={LABEL}>
        {label}
      </label>
      {children}
    </div>
  );
}

interface NumInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type"> {
  value: number;
  onChange: (value: number) => void;
}

/**
 * Decimal-friendly numeric input. Keeps its own text while focused so values
 * like "12." or "0.5" can be typed naturally, then normalises on blur.
 */
function NumInput({ value, onChange, className = "", onBlur, ...rest }: NumInputProps) {
  const [text, setText] = useState(() => (value === 0 ? "" : String(value)));

  return (
    <input
      {...rest}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      value={text}
      onChange={(event) => {
        const raw = event.target.value.replace(/[^0-9.]/g, "");
        const clean = raw.replace(/(\..*)\./g, "$1");
        setText(clean);
        const parsed = Number.parseFloat(clean);
        onChange(Number.isFinite(parsed) ? parsed : 0);
      }}
      onBlur={(event) => {
        const parsed = Number.parseFloat(text);
        const safe = Number.isFinite(parsed) ? parsed : 0;
        onChange(safe);
        setText(safe === 0 ? "" : String(safe));
        onBlur?.(event);
      }}
      className={`${INPUT} tabular-nums ${className}`}
    />
  );
}

function TemplateThumb({ id, accent }: { id: TemplateId; accent: string }) {
  return (
    <div className="relative h-16 w-full overflow-hidden rounded-md border border-line bg-white p-2">
      {id === "modern" && (
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ background: accent }}
        />
      )}
      <div
        className={`flex items-start justify-between ${
          id === "modern" ? "mt-1.5" : ""
        }`}
      >
        <div className="space-y-1 pt-0.5">
          <div className="h-1.5 w-8 rounded-full bg-ink/70" />
          <div className="h-1 w-6 rounded-full bg-ink/20" />
          <div className="h-1 w-7 rounded-full bg-ink/15" />
        </div>
        <div
          className={
            id === "classic"
              ? "font-display text-[7px] font-semibold tracking-wider"
              : "text-[6px] font-bold tracking-widest"
          }
          style={{ color: id === "minimal" ? "#14201c" : accent }}
        >
          INVOICE
        </div>
      </div>
      <div className="mt-2 space-y-1">
        <div
          className="h-px w-full"
          style={{ background: id === "minimal" ? "#14201c" : accent }}
        />
        <div className="h-1 w-full rounded-full bg-ink/10" />
        <div className="h-1 w-4/5 rounded-full bg-ink/10" />
        <div
          className="ml-auto h-1.5 w-5 rounded-full"
          style={{ background: id === "minimal" ? "#14201c" : accent }}
        />
      </div>
    </div>
  );
}

function Card({
  title,
  subtitle,
  right,
  children,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-paper p-5 shadow-[0_1px_2px_rgba(20,32,28,0.04)] sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-ink">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-0.5 text-xs leading-relaxed text-muted">{subtitle}</p>
          ) : null}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

function UpgradeDialog({
  onClose,
  onActivated,
}: {
  onClose: () => void;
  onActivated: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/50 p-4 py-10 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Upgrade to InvoicePilot Pro"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-line bg-paper p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-muted transition hover:bg-ink/5 hover:text-ink"
        >
          <X size={18} />
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold">
          <Sparkles size={13} />
          InvoicePilot Pro
        </span>
        <h2 className="mt-3 pr-8 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Invoices that look 100% yours.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          One payment. No subscription. Unlock Pro on this browser in seconds.
        </p>
        <div className="mt-5">
          <ProPanel onActivated={onActivated} />
        </div>
      </div>
    </div>
  );
}

export function InvoiceEditor() {
  const [invoice, setInvoice] = useState<Invoice>(EMPTY_INVOICE);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  /** Incremented when the whole form is replaced so numeric inputs remount. */
  const [rev, setRev] = useState(0);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const pro = usePro();

  // Load the saved draft (or a fresh dated invoice) and apply deep-link params.
  // Deferred to a timeout callback: React 19 lint forbids synchronous setState
  // directly in an effect body, and this also guarantees the first paint
  // matches the server-rendered markup before local data is read.
  useEffect(() => {
    let cancelled = false;

    const timer = window.setTimeout(() => {
      if (cancelled) return;

      let next = loadStoredInvoice() ?? createDatedInvoice();
      const params = new URLSearchParams(window.location.search);
      const templateParam = params.get("template");
      const presetParam = params.get("preset");

      if (isTemplateId(templateParam)) {
        next = { ...next, template: templateParam };
      }
      if (isPresetId(presetParam)) {
        const preset = PRESETS[presetParam];
        next = {
          ...next,
          items: [
            {
              id: makeId(),
              description: preset.item.description,
              quantity: preset.item.quantity,
              rate: preset.item.rate,
            },
          ],
          notes: preset.notes,
          paymentDetails: next.paymentDetails || preset.paymentDetails,
          terms: preset.terms,
        };
      }

      setInvoice(next);
      setRev((r) => r + 1);
      setReady(true);
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // Autosave to this browser only.
  useEffect(() => {
    if (!ready) return;
    saveStoredInvoice(invoice);
  }, [invoice, ready]);

  const set = (patch: Partial<Invoice>) =>
    setInvoice((v) => ({ ...v, ...patch }));

  const setSender = (patch: Partial<Sender>) =>
    setInvoice((v) => ({ ...v, sender: { ...v.sender, ...patch } }));

  const setClient = (patch: Partial<Invoice["client"]>) =>
    setInvoice((v) => ({ ...v, client: { ...v.client, ...patch } }));

  const addItem = () =>
    setInvoice((v) => ({
      ...v,
      items: [
        ...v.items,
        { id: makeId(), description: "", quantity: 1, rate: 0 },
      ],
    }));

  function applyPreset(id: PresetId) {
    const preset = PRESETS[id];
    setInvoice((v) => ({
      ...v,
      items: [
        {
          id: makeId(),
          description: preset.item.description,
          quantity: preset.item.quantity,
          rate: preset.item.rate,
        },
      ],
      notes: v.notes.trim() ? v.notes : preset.notes,
      paymentDetails: v.paymentDetails.trim()
        ? v.paymentDetails
        : preset.paymentDetails,
      terms: preset.terms,
    }));
    setRev((r) => r + 1);
  }

  const updateItem = (id: string, patch: Partial<LineItem>) =>
    setInvoice((v) => ({
      ...v,
      items: v.items.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      ),
    }));

  const removeItem = (id: string) =>
    setInvoice((v) =>
      v.items.length <= 1
        ? v
        : { ...v, items: v.items.filter((item) => item.id !== id) },
    );

  function startNew() {
    if (
      !window.confirm(
        "Start a new invoice? This clears the current form and bumps the invoice number.",
      )
    ) {
      return;
    }
    setInvoice((v) => {
      const fresh = createDatedInvoice();
      return {
        ...fresh,
        number: nextInvoiceNumber(v.number),
        template: v.template,
        accent: v.accent,
        logo: v.logo,
        sender: v.sender,
        currency: v.currency,
        paymentDetails: v.paymentDetails,
        terms: v.terms,
      };
    });
    setRev((r) => r + 1);
    setTab("edit");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDownload() {
    setTab("preview");
    window.setTimeout(() => window.print(), 80);
  }

  function handleLogoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      window.alert("Please choose a PNG, JPG or WebP image.");
      return;
    }
    if (file.size > 1_000_000) {
      window.alert("That image is larger than 1 MB. Please choose a smaller file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") set({ logo: reader.result });
    };
    reader.readAsDataURL(file);
  }

  const totals = computeTotals(invoice);

  return (
    <>
      {/* Toolbar */}
      <div className="no-print border-b border-line bg-paper/70">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
              Invoice generator
            </h1>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
              <Check size={13} className="text-accent" />
              {ready
                ? "Autosaved in this browser — nothing is uploaded."
                : "Loading your invoice…"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={startNew}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/25 hover:bg-white"
            >
              <FilePlus2 size={15} />
              <span className="hidden sm:inline">New invoice</span>
              <span className="sm:hidden">New</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark sm:px-5"
            >
              <Download size={16} />
              Download PDF
            </button>
          </div>
        </div>
      </div>

      <div className="print-reset mx-auto max-w-[1400px] px-4 pb-28 pt-5 sm:px-6 lg:pb-16">
        {/* Mobile tabs */}
        <div className="no-print mb-4 flex rounded-full border border-line bg-white p-1 lg:hidden">
          <button
            type="button"
            onClick={() => setTab("edit")}
            className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              tab === "edit" ? "bg-ink text-white" : "text-muted"
            }`}
          >
            1. Edit
          </button>
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              tab === "preview" ? "bg-ink text-white" : "text-muted"
            }`}
          >
            2. Preview
          </button>
        </div>

        <div className="print-reset grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_600px]">
          {/* ---------------- Form ---------------- */}
          <div className={tab === "edit" ? "space-y-5" : "hidden space-y-5 lg:block"}>
            {/* Design */}
            <Card
              title="Design & branding"
              subtitle="Pick a template, then make it yours."
              right={
                pro ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-dark">
                    <Sparkles size={11} /> Pro
                  </span>
                ) : null
              }
            >
              <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-cream/70 px-3 py-2.5">
                <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                  <Wand2 size={13} className="text-accent" />
                  Quick start:
                </span>
                {PRESET_LIST.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink/75 transition hover:border-accent/40 hover:bg-accent-soft hover:text-accent-dark"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {TEMPLATES.map((template) => {
                  const selected = invoice.template === template.id;
                  return (
                    <button
                      key={template.id}
                      type="button"
                      onClick={() => set({ template: template.id })}
                      aria-pressed={selected}
                      className={`rounded-xl border p-2.5 text-left transition ${
                        selected
                          ? "border-accent bg-accent-soft/50 ring-1 ring-accent"
                          : "border-line bg-white hover:border-ink/25"
                      }`}
                    >
                      <TemplateThumb id={template.id} accent={invoice.accent} />
                      <div className="mt-2 text-xs font-semibold text-ink">
                        {template.name}
                      </div>
                      <div className="text-[11px] text-muted">{template.blurb}</div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <span className={LABEL}>Accent colour</span>
                <div className="flex flex-wrap items-center gap-2">
                  {ACCENT_SWATCHES.map((swatch) => {
                    const selected = invoice.accent.toLowerCase() === swatch.value;
                    return (
                      <button
                        key={swatch.value}
                        type="button"
                        title={swatch.name}
                        aria-label={`${swatch.name} accent`}
                        aria-pressed={selected}
                        onClick={() => set({ accent: swatch.value })}
                        className={`h-8 w-8 rounded-full border-2 transition ${
                          selected
                            ? "border-ink ring-2 ring-ink/10 ring-offset-2 ring-offset-paper"
                            : "border-transparent hover:scale-105"
                        }`}
                        style={{ background: swatch.value }}
                      />
                    );
                  })}

                  {pro ? (
                    <label className="ml-1 inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-2.5 py-1.5 text-xs font-medium text-ink">
                      <input
                        type="color"
                        value={invoice.accent}
                        onChange={(event) => set({ accent: event.target.value })}
                        aria-label="Custom brand colour"
                        className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                      />
                      Custom
                    </label>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setUpgradeOpen(true)}
                      className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-dashed border-line bg-white/70 px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-accent/40 hover:text-accent-dark"
                    >
                      <Lock size={12} />
                      Custom colour
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-medium text-muted">Logo</span>
                  {!pro ? (
                    <span className="rounded-full bg-gold-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                      Pro
                    </span>
                  ) : null}
                </div>

                {pro ? (
                  invoice.logo ? (
                    <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={invoice.logo}
                        alt="Your logo"
                        className="h-10 w-10 rounded-lg border border-line bg-white object-contain p-1"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => logoInputRef.current?.click()}
                          className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-ink/25"
                        >
                          Replace
                        </button>
                        <button
                          type="button"
                          onClick={() => set({ logo: "" })}
                          className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted transition hover:bg-ink/5 hover:text-ink"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-ink/25 bg-white px-3 py-3 text-sm font-medium text-ink/75 transition hover:border-accent hover:bg-accent-soft/40 hover:text-accent-dark"
                    >
                      <Upload size={15} />
                      Upload logo (PNG, JPG or WebP · max 1 MB)
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={() => setUpgradeOpen(true)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-dashed border-line bg-white/60 px-3 py-3 text-sm font-medium text-muted transition hover:border-accent/40 hover:bg-accent-soft/30"
                  >
                    <span className="flex items-center gap-2">
                      <Lock size={14} />
                      Add your logo to invoices
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-accent">
                      Unlock Pro
                    </span>
                  </button>
                )}
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handleLogoChange}
                />
              </div>
            </Card>

            {/* Your details */}
            <Card title="Your details" subtitle="Who is sending this invoice.">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field label="Your name or business" htmlFor="sender-name" className="sm:col-span-2">
                  <input
                    id="sender-name"
                    className={INPUT}
                    placeholder="Maya Chen Studio"
                    autoComplete="organization"
                    value={invoice.sender.name}
                    onChange={(event) => setSender({ name: event.target.value })}
                  />
                </Field>
                <Field label="Email" htmlFor="sender-email">
                  <input
                    id="sender-email"
                    type="email"
                    className={INPUT}
                    placeholder="hello@yourstudio.com"
                    autoComplete="email"
                    value={invoice.sender.email}
                    onChange={(event) => setSender({ email: event.target.value })}
                  />
                </Field>
                <Field label="Phone" htmlFor="sender-phone">
                  <input
                    id="sender-phone"
                    type="tel"
                    className={INPUT}
                    placeholder="+1 (555) 000-0000"
                    autoComplete="tel"
                    value={invoice.sender.phone}
                    onChange={(event) => setSender({ phone: event.target.value })}
                  />
                </Field>
                <Field label="Website" htmlFor="sender-website" className="sm:col-span-2">
                  <input
                    id="sender-website"
                    className={INPUT}
                    placeholder="yourstudio.com"
                    value={invoice.sender.website}
                    onChange={(event) => setSender({ website: event.target.value })}
                  />
                </Field>
                <Field label="Business address" htmlFor="sender-address" className="sm:col-span-2">
                  <textarea
                    id="sender-address"
                    rows={2}
                    className={`${INPUT} resize-y`}
                    placeholder={"123 Market Street, Suite 4\nSan Francisco, CA 94103"}
                    autoComplete="street-address"
                    value={invoice.sender.address}
                    onChange={(event) => setSender({ address: event.target.value })}
                  />
                </Field>
              </div>
            </Card>

            {/* Client */}
            <Card title="Bill to" subtitle="The client or company paying this invoice.">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field label="Client name" htmlFor="client-name" className="sm:col-span-2">
                  <input
                    id="client-name"
                    className={INPUT}
                    placeholder="Northwind Coffee Co."
                    value={invoice.client.name}
                    onChange={(event) => setClient({ name: event.target.value })}
                  />
                </Field>
                <Field label="Client email" htmlFor="client-email" className="sm:col-span-2">
                  <input
                    id="client-email"
                    type="email"
                    className={INPUT}
                    placeholder="accounts@client.com"
                    value={invoice.client.email}
                    onChange={(event) => setClient({ email: event.target.value })}
                  />
                </Field>
                <Field label="Client address" htmlFor="client-address" className="sm:col-span-2">
                  <textarea
                    id="client-address"
                    rows={2}
                    className={`${INPUT} resize-y`}
                    placeholder={"88 Harbor Road\nOakland, CA 94607"}
                    value={invoice.client.address}
                    onChange={(event) => setClient({ address: event.target.value })}
                  />
                </Field>
              </div>
            </Card>

            {/* Invoice details */}
            <Card title="Invoice details" subtitle="Number, dates and currency.">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field label="Invoice number" htmlFor="inv-number">
                  <input
                    id="inv-number"
                    className={INPUT}
                    placeholder="INV-0001"
                    value={invoice.number}
                    onChange={(event) => set({ number: event.target.value })}
                  />
                </Field>
                <Field label="Currency" htmlFor="inv-currency">
                  <select
                    id="inv-currency"
                    className={INPUT}
                    value={invoice.currency}
                    onChange={(event) => set({ currency: event.target.value })}
                  >
                    {CURRENCIES.map((currency) => (
                      <option key={currency.code} value={currency.code}>
                        {currency.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Issue date" htmlFor="inv-issue">
                  <input
                    id="inv-issue"
                    type="date"
                    className={INPUT}
                    value={invoice.issueDate}
                    onChange={(event) => set({ issueDate: event.target.value })}
                  />
                </Field>
                <Field label="Due date" htmlFor="inv-due">
                  <input
                    id="inv-due"
                    type="date"
                    className={INPUT}
                    value={invoice.dueDate}
                    onChange={(event) => set({ dueDate: event.target.value })}
                  />
                </Field>
                <Field
                  label="PO number (optional)"
                  htmlFor="inv-po"
                  className="sm:col-span-2"
                >
                  <input
                    id="inv-po"
                    className={INPUT}
                    placeholder="Purchase order reference, if your client gave you one"
                    value={invoice.poNumber}
                    onChange={(event) => set({ poNumber: event.target.value })}
                  />
                </Field>
              </div>
            </Card>

            {/* Line items */}
            <Card
              title="Line items"
              subtitle="Describe what you delivered. Amount is quantity × rate."
            >
              <div
                className={`hidden pb-2 text-[11px] font-medium uppercase tracking-wider text-muted sm:grid ${ITEM_GRID}`}
              >
                <span>Description</span>
                <span className="text-right">Qty</span>
                <span className="text-right">Rate</span>
                <span className="text-right">Amount</span>
                <span className="sr-only">Remove</span>
              </div>

              <div className="space-y-3">
                {invoice.items.map((item, index) => (
                  <div
                    key={item.id}
                    className={`grid gap-2 rounded-xl border border-line bg-white p-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 ${ITEM_GRID}`}
                  >
                    <div>
                      <label
                        htmlFor={`item-desc-${item.id}`}
                        className="mb-1 block text-[11px] font-medium text-muted sm:hidden"
                      >
                        Description
                      </label>
                      <input
                        id={`item-desc-${item.id}`}
                        className={INPUT}
                        placeholder={
                          index === 0
                            ? "e.g. Brand identity design"
                            : "Describe the work"
                        }
                        value={item.description}
                        onChange={(event) =>
                          updateItem(item.id, { description: event.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`item-qty-${item.id}`}
                        className="mb-1 block text-[11px] font-medium text-muted sm:hidden"
                      >
                        Qty
                      </label>
                      <NumInput
                        key={`qty-${rev}-${item.id}`}
                        id={`item-qty-${item.id}`}
                        aria-label="Quantity"
                        placeholder="1"
                        value={item.quantity}
                        onChange={(value) => updateItem(item.id, { quantity: value })}
                        className="text-right"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`item-rate-${item.id}`}
                        className="mb-1 block text-[11px] font-medium text-muted sm:hidden"
                      >
                        Rate
                      </label>
                      <NumInput
                        key={`rate-${rev}-${item.id}`}
                        id={`item-rate-${item.id}`}
                        aria-label="Rate"
                        placeholder="0"
                        value={item.rate}
                        onChange={(value) => updateItem(item.id, { rate: value })}
                        className="text-right"
                      />
                    </div>
                    <div className="flex items-center justify-between sm:block sm:text-right">
                      <span className="text-[11px] font-medium text-muted sm:hidden">
                        Amount
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-ink">
                        {formatMoney(lineAmount(item), invoice.currency)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      disabled={invoice.items.length <= 1}
                      aria-label={`Remove line item ${index + 1}`}
                      className="justify-self-end rounded-lg p-1.5 text-muted transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addItem}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink/25 px-3.5 py-2 text-xs font-semibold text-ink/75 transition hover:border-accent hover:bg-accent-soft/50 hover:text-accent-dark"
              >
                <Plus size={14} />
                Add line item
              </button>
            </Card>

            {/* Discount & tax */}
            <Card title="Discount & tax" subtitle="Optional. Leave blank if they don't apply.">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="discount-type" className={LABEL}>
                    Discount
                  </label>
                  <div className="flex gap-2">
                    <select
                      id="discount-type"
                      className={`${INPUT} min-w-0 flex-1`}
                      value={invoice.discountType}
                      onChange={(event) => {
                        const type = event.target.value as DiscountType;
                        set({
                          discountType: type,
                          discountValue: type === "none" ? 0 : invoice.discountValue,
                        });
                      }}
                    >
                      <option value="none">None</option>
                      <option value="percent">Percentage (%)</option>
                      <option value="fixed">Fixed amount</option>
                    </select>
                    {invoice.discountType !== "none" && (
                      <div className="flex w-28 shrink-0 items-center gap-1.5">
                        <NumInput
                          key={`discount-${rev}-${invoice.discountType}`}
                          aria-label="Discount value"
                          placeholder="0"
                          value={invoice.discountValue}
                          onChange={(value) => set({ discountValue: value })}
                          className="text-right"
                        />
                        <span className="text-xs font-medium text-muted">
                          {invoice.discountType === "percent" ? "%" : invoice.currency}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <span className={LABEL}>Tax</span>
                  <div className="flex gap-2">
                    <input
                      aria-label="Tax label"
                      className={`${INPUT} min-w-0 flex-1`}
                      placeholder="VAT / Sales tax"
                      value={invoice.taxLabel}
                      onChange={(event) => set({ taxLabel: event.target.value })}
                    />
                    <div className="flex w-24 shrink-0 items-center gap-1.5">
                      <NumInput
                        key={`tax-${rev}`}
                        aria-label="Tax rate"
                        placeholder="0"
                        value={invoice.taxRate}
                        onChange={(value) => set({ taxRate: value })}
                        className="text-right"
                      />
                      <span className="text-xs font-medium text-muted">%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-accent-soft/50 px-4 py-3">
                <span className="text-xs font-medium text-muted">Invoice total</span>
                <span className="text-lg font-semibold tabular-nums text-ink">
                  {formatMoney(totals.total, invoice.currency)}
                </span>
              </div>
            </Card>

            {/* Payment & notes */}
            <Card
              title="Payment details & notes"
              subtitle="Shown at the bottom of your invoice."
            >
              <div className="grid gap-3.5">
                <Field label="Payment details" htmlFor="inv-payment">
                  <textarea
                    id="inv-payment"
                    rows={3}
                    className={`${INPUT} resize-y`}
                    placeholder={
                      "Bank transfer\nAccount name: Your name or business\nAccount number / IBAN: XXXX\nReference: invoice number"
                    }
                    value={invoice.paymentDetails}
                    onChange={(event) => set({ paymentDetails: event.target.value })}
                  />
                </Field>
                <Field label="Notes to client" htmlFor="inv-notes">
                  <textarea
                    id="inv-notes"
                    rows={2}
                    className={`${INPUT} resize-y`}
                    placeholder="Thank you for your business! Anything the client should know?"
                    value={invoice.notes}
                    onChange={(event) => set({ notes: event.target.value })}
                  />
                </Field>
                <Field label="Payment terms" htmlFor="inv-terms">
                  <textarea
                    id="inv-terms"
                    rows={2}
                    className={`${INPUT} resize-y`}
                    placeholder="Payment due within 14 days of the invoice date."
                    value={invoice.terms}
                    onChange={(event) => set({ terms: event.target.value })}
                  />
                </Field>
              </div>
            </Card>

            <p className="flex items-center justify-center gap-1.5 px-4 text-center text-xs leading-relaxed text-muted">
              <Lock size={12} className="shrink-0" />
              Your invoice is saved automatically in this browser. InvoicePilot
              never uploads your data.
            </p>
          </div>

          {/* ---------------- Preview ---------------- */}
          <div
            className={`print-reset lg:sticky lg:top-20 ${
              tab === "preview" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="no-print mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Eye size={16} className="text-accent" />
                Live preview
              </div>
              <span className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-muted">
                {TEMPLATES.find((template) => template.id === invoice.template)?.name ??
                  invoice.template}{" "}
                template
              </span>
            </div>

            <div className="print-reset inv-frame overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-30px_rgba(20,32,28,0.35),0_2px_6px_rgba(20,32,28,0.06)]">
              <InvoicePreview invoice={invoice} isPro={pro} paperId="invoice-paper" />
            </div>

            <div className="no-print mt-4 rounded-2xl border border-line bg-white/70 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-muted">
                  <strong className="font-semibold text-ink">
                    To save as PDF:
                  </strong>{" "}
                  click Download PDF, then choose “Save as PDF” as the
                  destination in the print dialog.
                </p>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/85"
                >
                  <Download size={15} />
                  Download PDF
                </button>
              </div>
              {!pro && (
                <button
                  type="button"
                  onClick={() => setUpgradeOpen(true)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-accent/40 bg-accent-soft/40 px-3 py-2 text-xs font-medium text-accent-dark transition hover:bg-accent-soft"
                >
                  <Sparkles size={13} />
                  Remove the watermark, add your logo & brand colour — Pro{" "}
                  {site.pro.priceLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile action bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-cream/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl gap-2">
          {tab === "edit" ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setTab("preview");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-3 text-sm font-semibold text-ink"
              >
                <Eye size={16} />
                Preview
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white"
              >
                <Download size={16} />
                Download PDF
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setTab("edit");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-3 text-sm font-semibold text-ink"
            >
              <PencilLine size={16} />
              Back to editing
            </button>
          )}
        </div>
      </div>

      {upgradeOpen && (
        <UpgradeDialog
          onClose={() => setUpgradeOpen(false)}
          onActivated={() => setUpgradeOpen(false)}
        />
      )}
    </>
  );
}
