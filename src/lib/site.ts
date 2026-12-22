const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://invoicepilot.example";

export const site = {
  name: "InvoicePilot",
  tagline: "Free invoice generator for freelancers",
  description:
    "Create a professional invoice in two minutes. Add your line items, pick a style and download a print-ready PDF — free, no signup, and your data never leaves your browser.",
  url: rawUrl.replace(/\/+$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@invoicepilot.example",
  pro: {
    price: 19,
    priceLabel: "$19",
    checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_URL || "",
    licenseProvider: process.env.NEXT_PUBLIC_LICENSE_PROVIDER || "",
    gumroadProductId: process.env.NEXT_PUBLIC_GUMROAD_PRODUCT_ID || "",
    staticUnlockCode: process.env.NEXT_PUBLIC_UNLOCK_CODE || "",
  },
  ads: {
    client: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
    slot: process.env.NEXT_PUBLIC_ADSENSE_SLOT || "",
  },
} as const;

export interface AffiliateTool {
  key: string;
  name: string;
  blurb: string;
  url: string;
  isAffiliate: boolean;
}

export function getAffiliateTools(): AffiliateTool[] {
  const tools = [
    {
      key: "wave",
      name: "Wave",
      blurb: "Free invoicing and accounting for solo businesses, with paid payroll and payments add-ons.",
      fallback: "https://www.waveapps.com",
      url: process.env.NEXT_PUBLIC_AFF_WAVE_URL || "",
    },
    {
      key: "freshbooks",
      name: "FreshBooks",
      blurb: "Accounting software for freelancers and small agencies — invoices, expenses and time tracking.",
      fallback: "https://www.freshbooks.com",
      url: process.env.NEXT_PUBLIC_AFF_FRESHBOOKS_URL || "",
    },
    {
      key: "bonsai",
      name: "Bonsai",
      blurb: "Contracts, proposals, invoices and bookkeeping in one workspace for creative teams.",
      fallback: "https://www.hellobonsai.com",
      url: process.env.NEXT_PUBLIC_AFF_BONSAI_URL || "",
    },
  ];

  return tools.map((tool) => ({
    key: tool.key,
    name: tool.name,
    blurb: tool.blurb,
    url: tool.url || tool.fallback,
    isAffiliate: Boolean(tool.url),
  }));
}
