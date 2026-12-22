import type { Invoice, LineItem, TemplateId, Totals } from "./types";
import { isCurrency } from "./currencies";

export const INVOICE_STORAGE_KEY = "invoicepilot.invoice.v1";

export const DEFAULT_ACCENT = "#0f7a5f";

export const ACCENT_SWATCHES = [
  { name: "Forest", value: "#0f7a5f" },
  { name: "Navy", value: "#1f3a5f" },
  { name: "Ink", value: "#1c2226" },
  { name: "Plum", value: "#6b3a6e" },
  { name: "Rust", value: "#b4552d" },
  { name: "Ocean", value: "#0f6f8f" },
];

export const TEMPLATE_IDS: TemplateId[] = ["classic", "modern", "minimal"];

export function isTemplateId(value: string | null): value is TemplateId {
  return value === "classic" || value === "modern" || value === "minimal";
}

export const EMPTY_INVOICE: Invoice = {
  template: "classic",
  accent: DEFAULT_ACCENT,
  logo: "",
  sender: {
    name: "",
    email: "",
    phone: "",
    address: "",
    website: "",
  },
  client: {
    name: "",
    email: "",
    address: "",
  },
  number: "INV-0001",
  issueDate: "",
  dueDate: "",
  currency: "USD",
  poNumber: "",
  items: [{ id: "item-1", description: "", quantity: 1, rate: 0 }],
  discountType: "none",
  discountValue: 0,
  taxLabel: "Tax",
  taxRate: 0,
  paymentDetails: "",
  notes: "",
  terms: "Payment due within 14 days of the invoice date.",
};

let idCounter = 0;

/** Generates a stable, unique-enough id for line items. Only call from event handlers or effects. */
export function makeId(prefix = "item"): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

export function toDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setDate(next.getDate() + days);
  return next;
}

export function formatDate(iso: string): string {
  if (!iso) return "—";
  const parts = iso.split("-").map(Number);
  const [y, m, d] = parts;
  if (!y || !m || !d) return iso;
  const date = new Date(y, m - 1, d);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function safeNumber(value: unknown, fallback = 0): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function lineAmount(item: LineItem): number {
  return round2(safeNumber(item.quantity) * safeNumber(item.rate));
}

export function computeTotals(invoice: Invoice): Totals {
  const subtotal = round2(
    invoice.items.reduce((sum, item) => sum + lineAmount(item), 0),
  );

  let discount = 0;
  if (invoice.discountType === "percent") {
    const pct = Math.min(100, Math.max(0, safeNumber(invoice.discountValue)));
    discount = round2((subtotal * pct) / 100);
  } else if (invoice.discountType === "fixed") {
    discount = round2(
      Math.min(subtotal, Math.max(0, safeNumber(invoice.discountValue))),
    );
  }

  const taxable = round2(Math.max(0, subtotal - discount));
  const rate = Math.max(0, safeNumber(invoice.taxRate));
  const tax = round2((taxable * rate) / 100);

  return {
    subtotal,
    discount,
    taxable,
    tax,
    total: round2(taxable + tax),
  };
}

/** Returns a fresh invoice dated today, due in 14 days. Call only inside event handlers/effects. */
export function createDatedInvoice(): Invoice {
  const today = new Date();
  return {
    ...EMPTY_INVOICE,
    sender: { ...EMPTY_INVOICE.sender },
    client: { ...EMPTY_INVOICE.client },
    items: [{ id: makeId(), description: "", quantity: 1, rate: 0 }],
    issueDate: toDateInput(today),
    dueDate: toDateInput(addDays(today, 14)),
  };
}

export function nextInvoiceNumber(current: string): string {
  const match = /^(.*?)(\d+)(\D*)$/.exec(current.trim() || "INV-0001");
  if (!match) return "INV-0002";
  const [, prefix, digits, suffix] = match;
  const next = String(Number(digits) + 1).padStart(digits.length, "0");
  return `${prefix}${next}${suffix}`;
}

export function normalizeInvoice(input: unknown): Invoice {
  const raw = (input && typeof input === "object" ? input : {}) as Partial<Invoice>;
  const rawSender = (raw.sender && typeof raw.sender === "object" ? raw.sender : {}) as Partial<Invoice["sender"]>;
  const rawClient = (raw.client && typeof raw.client === "object" ? raw.client : {}) as Partial<Invoice["client"]>;

  const items: LineItem[] =
    Array.isArray(raw.items) && raw.items.length > 0
      ? raw.items.slice(0, 200).map((item, index) => {
          const it = (item && typeof item === "object" ? item : {}) as Partial<LineItem>;
          return {
            id: typeof it.id === "string" && it.id ? it.id : makeId(`item-${index + 1}`),
            description: String(it.description ?? ""),
            quantity: safeNumber(it.quantity, 1),
            rate: safeNumber(it.rate, 0),
          };
        })
      : [{ id: makeId(), description: "", quantity: 1, rate: 0 }];

  const template: TemplateId =
    raw.template === "modern" || raw.template === "minimal" || raw.template === "classic"
      ? raw.template
      : "classic";

  const currency = typeof raw.currency === "string" && isCurrency(raw.currency) ? raw.currency : "USD";
  const accent =
    typeof raw.accent === "string" && /^#[0-9a-fA-F]{6}$/.test(raw.accent)
      ? raw.accent
      : DEFAULT_ACCENT;
  const discountType =
    raw.discountType === "percent" || raw.discountType === "fixed" ? raw.discountType : "none";

  return {
    template,
    accent,
    logo: typeof raw.logo === "string" ? raw.logo : "",
    sender: {
      name: String(rawSender.name ?? ""),
      email: String(rawSender.email ?? ""),
      phone: String(rawSender.phone ?? ""),
      address: String(rawSender.address ?? ""),
      website: String(rawSender.website ?? ""),
    },
    client: {
      name: String(rawClient.name ?? ""),
      email: String(rawClient.email ?? ""),
      address: String(rawClient.address ?? ""),
    },
    number: String(raw.number ?? EMPTY_INVOICE.number),
    issueDate: typeof raw.issueDate === "string" ? raw.issueDate : "",
    dueDate: typeof raw.dueDate === "string" ? raw.dueDate : "",
    currency,
    poNumber: String(raw.poNumber ?? ""),
    items,
    discountType,
    discountValue: Math.max(0, safeNumber(raw.discountValue, 0)),
    taxLabel: String(raw.taxLabel ?? EMPTY_INVOICE.taxLabel),
    taxRate: Math.max(0, safeNumber(raw.taxRate, 0)),
    paymentDetails: String(raw.paymentDetails ?? ""),
    notes: String(raw.notes ?? ""),
    terms: String(raw.terms ?? EMPTY_INVOICE.terms),
  };
}

export function loadStoredInvoice(): Invoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(INVOICE_STORAGE_KEY);
    if (!raw) return null;
    return normalizeInvoice(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveStoredInvoice(invoice: Invoice): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(INVOICE_STORAGE_KEY, JSON.stringify(invoice));
  } catch {
    // Storage can be full or blocked (private mode). Autosave is best-effort.
  }
}

/** A realistic sample used for marketing previews. Dates are fixed so pages stay static. */
export const DEMO_INVOICE: Invoice = {
  template: "classic",
  accent: DEFAULT_ACCENT,
  logo: "",
  sender: {
    name: "Maya Chen Studio",
    email: "hello@mayachen.studio",
    phone: "+1 (415) 555-0138",
    address: "2145 Market Street, Suite 8\nSan Francisco, CA 94114",
    website: "mayachen.studio",
  },
  client: {
    name: "Northwind Coffee Co.",
    email: "accounts@northwindcoffee.com",
    address: "88 Harbor Road\nOakland, CA 94607",
  },
  number: "INV-0042",
  issueDate: "2026-11-02",
  dueDate: "2026-11-16",
  currency: "USD",
  poNumber: "PO-2291",
  items: [
    {
      id: "demo-1",
      description: "Brand identity design — logo suite, colour palette and usage guide",
      quantity: 1,
      rate: 1800,
    },
    {
      id: "demo-2",
      description: "Packaging artwork for seasonal roast line",
      quantity: 3,
      rate: 260,
    },
    {
      id: "demo-3",
      description: "Additional revision round",
      quantity: 2,
      rate: 95,
    },
  ],
  discountType: "none",
  discountValue: 0,
  taxLabel: "Sales tax",
  taxRate: 0,
  paymentDetails:
    "Bank transfer\nMercury Bank · Routing 084106768\nAccount 2214 8890 01\nReference: INV-0042",
  notes: "Thank you for the partnership! Final source files are included with this invoice.",
  terms: "Payment due within 14 days. Late payments accrue 1.5% interest per month.",
};
