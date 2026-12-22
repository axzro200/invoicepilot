export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  tip?: string;
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  dateLabel: string;
  readTime: string;
  intro: string[];
  sections: GuideSection[];
  checklist?: { title: string; items: string[] };
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-invoice-as-a-freelancer",
    title: "How to invoice as a freelancer (and actually get paid)",
    description:
      "A practical, no-fluff guide to writing freelance invoices that get paid on time: what to include, how to set terms, and when to follow up.",
    category: "Getting paid",
    date: "2026-11-18",
    dateLabel: "November 18, 2026",
    readTime: "7 min read",
    intro: [
      "You finished the work. The invoice is the last step between you and getting paid — and a sloppy one can quietly add weeks of delay.",
      "The good news: a great freelance invoice is not complicated. It just needs to be accurate, easy to understand, and easy to pay. This guide walks through exactly what to do, in the order you will actually do it.",
    ],
    sections: [
      {
        heading: "1. Put the essentials where the client expects them",
        paragraphs: [
          "Accounts payable teams process hundreds of invoices a month. They are not trying to make your life hard, but if something is missing they will put your invoice aside until they get around to asking you about it. Include these up front:",
        ],
        bullets: [
          "The word “Invoice” (so it is not mistaken for a quote or receipt).",
          "A unique invoice number, ideally sequential (INV-0001, INV-0002).",
          "The issue date and a clear due date.",
          "Your name or business name, address, email and phone.",
          "The client's legal name, billing address, and the email or contact for accounts payable.",
          "Each line item with a description, quantity and rate.",
          "The total amount due, and the currency.",
          "How to pay you — bank details, payment link or both.",
        ],
        tip: "Use the client's legal or billing entity name. A friendly first-name-only invoice can be rejected by their finance system.",
      },
      {
        heading: "2. Describe the work so nobody has to ask questions",
        paragraphs: [
          "Vague line items are the number one cause of invoice disputes. “Design work — $1,800” invites a question. “Brand identity package — logo suite, colour palette and usage guide (1 × $1,800)” does not.",
          "A strong line item answers three things: what you delivered, how much of it, and the rate. If the project had milestones or phases, say which one this invoice covers. If the client gave you a purchase order number, put it on the invoice.",
        ],
        bullets: [
          "Name the specific deliverable, not the general activity.",
          "Show quantity and rate separately when it helps the client check the math.",
          "Break large projects into phases or milestones so the amount is easy to approve.",
          "If a revision or extra request went beyond the brief, list it as its own line.",
        ],
      },
      {
        heading: "3. Set payment terms that protect your cash flow",
        paragraphs: [
          "Your payment terms tell the client when payment is due and what happens if it is late. Without them, the client's own default terms may apply — and those are often much longer than you would like.",
          "Net 14 (payment due 14 days after the invoice date) is a sensible default for most freelancers. Net 30 is common with larger companies, but try to avoid it for small clients. For new clients or projects over a few thousand dollars, ask for a deposit before work begins and invoice the balance on delivery.",
        ],
        bullets: [
          "State the due date as both a number of days and a calendar date.",
          "For larger projects, split the invoice into a deposit and a final payment.",
          "Add a late-payment clause — even a simple one — such as 1.5% interest per month on overdue balances.",
          "Mention accepted payment methods and the currency so there are no surprises.",
        ],
        tip: "If a client insists on Net 60, ask for 50% up front. A smaller final invoice is easier to carry while you wait.",
      },
      {
        heading: "4. Make paying you effortless",
        paragraphs: [
          "Every extra step between “approved” and “paid” is a chance for your invoice to get stuck. Make the payment instructions impossible to miss and easy to copy.",
          "If you accept bank transfer, include the account name, account number or IBAN, and any reference the client should use. A payment link or your business PayPal/Wise details can be even simpler for small clients. If international transfers or card payments cost you a fee, decide in advance whether to absorb it or pass it on — and say so clearly.",
        ],
      },
      {
        heading: "5. Send it to the right person, then follow up on a schedule",
        paragraphs: [
          "Send the invoice as a PDF attached to a short, friendly email, and copy the person who actually approves payment if you know who they are. Keep the subject line specific: “Invoice INV-0042 — Northwind Coffee rebrand — due 16 Nov”.",
          "Most late payments are not malicious; they are forgetfulness or a busy inbox. A polite, scheduled follow-up works surprisingly well.",
        ],
        bullets: [
          "A few days before the due date: a short reminder that the invoice is coming due.",
          "One day after the due date: resend the invoice and ask if anything is needed to process it.",
          "One week overdue: a firmer email, plus a phone call if possible.",
          "Two weeks overdue: pause new work, reference your late-fee policy, and set a clear deadline for payment.",
        ],
        tip: "Keep the thread professional and factual. The goal is payment, not a fight.",
      },
      {
        heading: "6. Keep a clean paper trail",
        paragraphs: [
          "Save a PDF copy of every invoice you send and keep them numbered in order. You will need them for bookkeeping, taxes, and the occasional “did we ever pay this?” question.",
          "InvoicePilot saves your invoice draft in your browser as you type, so you can come back and finish it later. When you are ready, download the PDF and send it from your own email address — your client never needs an account.",
        ],
      },
    ],
    checklist: {
      title: "Freelance invoice checklist",
      items: [
        "Invoice number and the word “Invoice” are visible at the top",
        "Your business details and the client's billing details are correct",
        "Issue date and due date are both shown",
        "Every line item names the deliverable, quantity and rate",
        "Discounts and taxes are shown separately from the subtotal",
        "Total due and currency match the agreed price",
        "Payment instructions include a reference",
        "You saved a PDF copy for your records",
      ],
    },
  },
  {
    slug: "invoice-payment-terms-explained",
    title: "Invoice payment terms explained: Net 30, Net 15 and due on receipt",
    description:
      "Net 30, Net 15, due on receipt, EOM, deposits — what invoice payment terms mean, which ones to use, and how to write them so clients pay on time.",
    category: "Payment terms",
    date: "2026-10-29",
    dateLabel: "October 29, 2026",
    readTime: "6 min read",
    intro: [
      "“Net 30” on an invoice is a small phrase with a big effect on when you get paid. Pick the wrong terms and you can end up financing your client's business for two months.",
      "Here is what the common payment terms mean in plain English, which ones make sense for freelancers, and how to write them on your invoice.",
    ],
    sections: [
      {
        heading: "What payment terms actually mean",
        paragraphs: [
          "Payment terms are the rules for when and how an invoice must be paid. They usually specify a time window, counted from the invoice date (the day you issue the invoice), and sometimes a late-payment consequence.",
          "They only work if the due date on the invoice matches the terms in your contract or proposal. If your agreement says Net 30 and your invoice says due on receipt, you have created confusion — and a reason for the client to delay.",
        ],
      },
      {
        heading: "The common options, decoded",
        bullets: [
          "Due on receipt — payment is expected as soon as the client receives the invoice. Common for small consumer services and one-off digital products.",
          "Net 7 / Net 14 — payment is due 7 or 14 days after the invoice date. Net 14 is a practical default for freelancers.",
          "Net 30 — payment is due 30 days after the invoice date. This is the standard for larger companies and government clients.",
          "Net 45 / Net 60 — longer corporate terms. Only accept these when you can afford the wait or have negotiated a deposit.",
          "EOM (end of month) — payment is due by the end of the month in which the invoice was issued. “Net 30 EOM” gives the client until 30 days after month end.",
          "50% deposit — half up front, half on delivery. The single most effective way to protect your cash flow on larger projects.",
          "Milestone billing — you invoice after each agreed phase. Good for long projects where one final invoice would be too large to approve quickly.",
          "CIA / advance payment — cash in advance, paid before work starts. Common for new clients and custom work.",
        ],
      },
      {
        heading: "Which terms should you offer?",
        paragraphs: [
          "For most freelancers, the right choice depends on who the client is and how much work is involved:",
        ],
        bullets: [
          "New or small clients: due on receipt, Net 7, or Net 14.",
          "Larger companies and agencies: Net 30, with a deposit up front on projects over a few thousand dollars.",
          "Long projects: deposits or milestone billing so you are never funding months of work out of pocket.",
          "Urgent or custom work: a deposit before you start, no exceptions.",
        ],
        tip: "You can change your terms per client. You just cannot change them after the invoice is issued without a conversation.",
      },
      {
        heading: "How to write payment terms on an invoice",
        paragraphs: [
          "You do not need legal language. One clear sentence is enough. Put the due date near the top of the invoice, and the terms in a small “Payment terms” section at the bottom.",
        ],
        bullets: [
          "“Payment is due within 14 days of the invoice date (by March 14, 2026).”",
          "“Net 30. Please reference invoice INV-0042 with your payment.”",
          "“50% deposit due to begin; remaining balance due within 14 days of final delivery.”",
          "“Late payments accrue interest at 1.5% per month (18% per year).”",
        ],
      },
      {
        heading: "Late fees: the polite way to enforce them",
        paragraphs: [
          "A late fee is not about punishing a client who forgot to pay. It is a clear, pre-agreed consequence that makes paying on time the easier choice.",
          "Mention the fee in your contract and on the invoice. If an invoice goes overdue, send a friendly reminder first with the invoice attached. If payment is still not received, reference the late-fee clause and follow up by phone. Many freelancers also pause new work until the overdue balance is cleared — and say so politely in advance.",
        ],
        tip: "You do not have to charge a late fee the first time. Having it in writing is often enough to speed up payment.",
      },
      {
        heading: "A note on counting the days",
        paragraphs: [
          "Count from the invoice date unless your contract says otherwise. If you invoice on November 2 with Net 14, the due date is November 16. Make sure the due date printed on the invoice is an actual date — some billing systems cannot calculate terms for themselves and will default to the longest option available.",
        ],
      },
    ],
  },
  {
    slug: "what-to-include-on-an-invoice",
    title: "What to include on an invoice: 12 essentials (with examples)",
    description:
      "The 12 things every professional invoice needs, plus the extras that prevent payment delays and the common mistakes to avoid.",
    category: "Invoice basics",
    date: "2026-11-30",
    dateLabel: "November 30, 2026",
    readTime: "5 min read",
    intro: [
      "An invoice is a simple document, but a missing number or an unclear line item can delay payment for weeks. Whether you are writing your first invoice or tidying up an old template, this is the complete list of what belongs on it.",
    ],
    sections: [
      {
        heading: "The 12 things every invoice needs",
        bullets: [
          "1. The word “Invoice” — clearly visible, so it is not confused with a quote or statement.",
          "2. A unique invoice number — sequential and never reused (e.g. INV-0001).",
          "3. The issue date — the day the invoice is sent.",
          "4. The due date — when payment must arrive, as a specific calendar date.",
          "5. Your business details — name, address, email, phone and website.",
          "6. The client's details — legal or trading name, billing address and accounts email.",
          "7. Line items — a description of each deliverable or service.",
          "8. Quantities and rates — how much of each item and the price per unit.",
          "9. Taxes — the rate, the amount, and any tax or VAT registration number if applicable.",
          "10. Discounts — shown separately so the client can see what was reduced.",
          "11. The total due — clearly highlighted, in the agreed currency.",
          "12. Payment instructions — bank details or a payment link, plus what to use as a reference.",
        ],
      },
      {
        heading: "Optional details that prevent delays",
        paragraphs: [
          "These are not strictly required, but they save a round trip with the client's finance team:",
        ],
        bullets: [
          "A purchase order (PO) number, if the client gave you one.",
          "The project or contract name, so the invoice is easy to match to the work.",
          "Payment terms written out in words (Net 14, due on receipt, 50% deposit).",
          "A late-payment clause with the interest rate.",
          "A short thank-you note and a line about revisions or next steps.",
          "Your tax ID or VAT number when you are registered.",
        ],
      },
      {
        heading: "Common invoice mistakes to avoid",
        bullets: [
          "Reusing an invoice number for a different client or project.",
          "Vague line items such as “services” or “work completed”.",
          "No due date, or a due date that contradicts the contract.",
          "Mixing currencies or forgetting to state which currency you are billing in.",
          "An address or company name that does not match the client's records.",
          "Hiding the total among discounts and taxes instead of making it obvious.",
          "Sending an editable document when a PDF is expected.",
        ],
        tip: "A quick check before you hit send: would a stranger in accounts payable know exactly what to pay, how much, by when, and to which account?",
      },
      {
        heading: "What a good line item looks like",
        paragraphs: [
          "Good line items are specific enough that the client can approve them without asking a question. Compare these:",
        ],
        bullets: [
          "Weak: “Website work — $2,400.”",
          "Better: “Landing page design and development (responsive, CMS-ready) — 1 × $2,400.”",
          "Weak: “Writing — $450.”",
          "Better: “Long-form article — research, draft and one revision (1,200 words) — 1 × $450.”",
          "Weak: “Consulting — $900.”",
          "Better: “Strategy workshop and written action plan — 6 hours × $150.”",
        ],
      },
      {
        heading: "Keep a copy of every invoice",
        paragraphs: [
          "Save a PDF of every invoice you send, named with the invoice number and client — for example, INV-0042-Northwind.pdf. Number your invoices in sequence and keep them in one folder. When tax season arrives, or a client asks for a copy two years later, you will be glad you did.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
