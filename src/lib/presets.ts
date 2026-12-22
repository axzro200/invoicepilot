export type PresetId =
  | "designer"
  | "developer"
  | "consultant"
  | "writer"
  | "tutor"
  | "photographer";

export interface Preset {
  id: PresetId;
  label: string;
  blurb: string;
  item: { description: string; quantity: number; rate: number };
  notes: string;
  paymentDetails: string;
  terms: string;
}

const COMMON_TERMS = "Payment due within 14 days of the invoice date.";

const COMMON_PAYMENT =
  "Bank transfer\nAccount name: Your name or business\nAccount number / IBAN: XXXX\nReference: invoice number";

export const PRESETS: Record<PresetId, Preset> = {
  designer: {
    id: "designer",
    label: "Designer",
    blurb: "Brand, logo and packaging projects with deposits and revision rounds.",
    item: {
      description: "Brand identity package — logo suite, colour palette and usage guide",
      quantity: 1,
      rate: 1800,
    },
    notes: "Includes two rounds of revisions. Final files are delivered within 5 business days of approval.",
    paymentDetails: COMMON_PAYMENT,
    terms: "50% deposit is due before work begins; the balance is due within 14 days of delivery.",
  },
  developer: {
    id: "developer",
    label: "Web developer",
    blurb: "Website builds, retainers and maintenance billed by project or hour.",
    item: {
      description: "Landing page design and development (responsive, CMS-ready)",
      quantity: 1,
      rate: 2400,
    },
    notes: "Milestone 1 of 2. Hosting and third-party subscriptions are billed separately at cost.",
    paymentDetails: COMMON_PAYMENT,
    terms: "Net 14. Work begins once the first invoice is paid.",
  },
  consultant: {
    id: "consultant",
    label: "Consultant",
    blurb: "Strategy sessions, workshops and advisory work billed hourly or daily.",
    item: {
      description: "Strategy workshop and written action plan",
      quantity: 6,
      rate: 150,
    },
    notes: "Includes workshop preparation, a 90-minute session and a written summary within 48 hours.",
    paymentDetails: COMMON_PAYMENT,
    terms: COMMON_TERMS,
  },
  writer: {
    id: "writer",
    label: "Writer",
    blurb: "Articles, copywriting and content projects billed per piece or per word.",
    item: {
      description: "Long-form article — research, draft and one revision (1,200 words)",
      quantity: 1,
      rate: 450,
    },
    notes: "Includes one round of revisions. Additional revisions are billed at my standard hourly rate.",
    paymentDetails: COMMON_PAYMENT,
    terms: "Payment due within 7 days of delivery.",
  },
  tutor: {
    id: "tutor",
    label: "Tutor",
    blurb: "Lessons and coaching packages billed per session or per month.",
    item: {
      description: "1:1 tutoring sessions (60 minutes each)",
      quantity: 4,
      rate: 60,
    },
    notes: "Sessions are held weekly online. 24 hours' notice is required to reschedule a session.",
    paymentDetails: COMMON_PAYMENT,
    terms: "Payment for the month is due before the first session.",
  },
  photographer: {
    id: "photographer",
    label: "Photographer",
    blurb: "Shoots, editing and licensing with clear usage terms.",
    item: {
      description: "Half-day brand photo shoot — 4 hours on location, 40 edited images",
      quantity: 1,
      rate: 850,
    },
    notes: "Includes a private online gallery and 40 edited high-resolution images for web and social use.",
    paymentDetails: COMMON_PAYMENT,
    terms: "25% non-refundable retainer due to book; remaining balance due on the shoot date.",
  },
};

export const PRESET_LIST: Preset[] = Object.values(PRESETS);

export function isPresetId(value: string | null): value is PresetId {
  return value !== null && Object.prototype.hasOwnProperty.call(PRESETS, value);
}
