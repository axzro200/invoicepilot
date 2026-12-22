import type { Metadata } from "next";
import { InvoiceEditor } from "@/components/invoice-editor";

export const metadata: Metadata = {
  title: "Free Invoice Generator — Create & Download an Invoice PDF",
  description:
    "Create a professional invoice online for free. Add line items, tax and discounts, pick a template and download a print-ready PDF. No signup and your data never leaves your browser.",
  alternates: { canonical: "/invoice" },
  openGraph: {
    title: "Free Invoice Generator — Create & Download an Invoice PDF",
    description:
      "Add line items, pick a template and download a print-ready invoice PDF in under two minutes. Free, no signup, private.",
    url: "/invoice",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "InvoicePilot invoice generator" }],
  },
};

export default function InvoicePage() {
  return (
    <main className="print-reset bg-cream">
      <InvoiceEditor />
    </main>
  );
}
