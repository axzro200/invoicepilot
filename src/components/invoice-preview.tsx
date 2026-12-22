import type { CSSProperties } from "react";
import { formatMoney } from "@/lib/currencies";
import { computeTotals, formatDate, lineAmount } from "@/lib/invoice";
import type { Invoice } from "@/lib/types";

interface InvoicePreviewProps {
  invoice: Invoice;
  /** When true, the watermark is removed and the uploaded logo is rendered. */
  isPro: boolean;
  /** Set to "invoice-paper" on the editor page so print styles target it. */
  paperId?: string;
}

function formatQty(value: number): string {
  const n = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 3 }).format(n);
}

function formatPercent(value: number): string {
  const n = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n);
}

export function InvoicePreview({ invoice, isPro, paperId }: InvoicePreviewProps) {
  const totals = computeTotals(invoice);
  const money = (amount: number) => formatMoney(amount, invoice.currency);

  const accent = /^#[0-9a-fA-F]{6}$/.test(invoice.accent)
    ? invoice.accent
    : "#0f7a5f";

  const senderLines = [
    invoice.sender.email.trim(),
    invoice.sender.phone.trim(),
    invoice.sender.website.trim(),
    invoice.sender.address.trim(),
  ]
    .filter(Boolean)
    .join("\n");

  const clientLines = [invoice.client.email.trim(), invoice.client.address.trim()]
    .filter(Boolean)
    .join("\n");

  const blocks: { title: string; text: string }[] = [];
  if (invoice.paymentDetails.trim()) {
    blocks.push({ title: "Payment details", text: invoice.paymentDetails.trim() });
  }
  if (invoice.notes.trim()) {
    blocks.push({ title: "Notes", text: invoice.notes.trim() });
  }

  const hasDiscount = totals.discount > 0;
  const hasTax = invoice.taxRate > 0;

  return (
    <div
      id={paperId}
      className={`inv-paper inv-${invoice.template}`}
      style={{ "--inv-accent": accent } as CSSProperties}
    >
      <div className="inv-doc">
        <header className="inv-head">
          <div className="inv-from">
            {isPro && invoice.logo ? (
              // Data-URL logo uploaded by the user; next/image is not suited to blob/data URLs.
              // eslint-disable-next-line @next/next/no-img-element
              <img className="inv-logo" src={invoice.logo} alt="" />
            ) : null}
            <div className="inv-from-name">
              {invoice.sender.name.trim() || "Your business name"}
            </div>
            <div className="inv-from-lines">
              {senderLines || "your@email.com · yourwebsite.com"}
            </div>
          </div>

          <div className="inv-meta">
            <div className="inv-title">INVOICE</div>
            <div className="inv-meta-row">
              <span>Invoice no.</span>
              <strong>{invoice.number.trim() || "INV-0001"}</strong>
            </div>
            <div className="inv-meta-row">
              <span>Issued</span>
              <strong>{formatDate(invoice.issueDate)}</strong>
            </div>
            <div className="inv-meta-row">
              <span>Due</span>
              <strong>{formatDate(invoice.dueDate)}</strong>
            </div>
          </div>
        </header>

        <section className="inv-parties">
          <div>
            <div className="inv-eyebrow">Billed to</div>
            <div className="inv-party-name">
              {invoice.client.name.trim() || "Client name"}
            </div>
            <div className="inv-party-lines">
              {clientLines || "client@email.com"}
            </div>
          </div>
          <div className="inv-po">
            {invoice.poNumber.trim() ? (
              <>
                <div className="inv-eyebrow">PO number</div>
                <div className="inv-party-name">{invoice.poNumber.trim()}</div>
              </>
            ) : null}
          </div>
        </section>

        <table className="inv-table">
          <thead>
            <tr>
              <th className="col-desc">Description</th>
              <th className="col-qty">Qty</th>
              <th className="col-rate">Rate</th>
              <th className="col-amt">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.length === 0 ? (
              <tr>
                <td colSpan={4} className="inv-empty">
                  No line items yet
                </td>
              </tr>
            ) : (
              invoice.items.map((item) => (
                <tr key={item.id}>
                  <td className="col-desc">
                    {item.description.trim() || "Item description"}
                  </td>
                  <td className="col-qty">{formatQty(item.quantity)}</td>
                  <td className="col-rate">{money(item.rate)}</td>
                  <td className="col-amt">{money(lineAmount(item))}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="inv-summary">
          <div className="inv-sum-row">
            <span>Subtotal</span>
            <span>{money(totals.subtotal)}</span>
          </div>
          {hasDiscount && (
            <div className="inv-sum-row">
              <span>
                Discount
                {invoice.discountType === "percent"
                  ? ` (${formatPercent(invoice.discountValue)}%)`
                  : ""}
              </span>
              <span>−{money(totals.discount)}</span>
            </div>
          )}
          {hasTax && (
            <div className="inv-sum-row">
              <span>
                {invoice.taxLabel.trim() || "Tax"} (
                {formatPercent(invoice.taxRate)}%)
              </span>
              <span>{money(totals.tax)}</span>
            </div>
          )}
          <div className="inv-sum-row inv-grand">
            <span>Total due</span>
            <span>{money(totals.total)}</span>
          </div>
        </div>

        {blocks.length > 0 && (
          <div
            className="inv-blocks"
            style={blocks.length === 1 ? { gridTemplateColumns: "1fr" } : undefined}
          >
            {blocks.map((block) => (
              <div key={block.title}>
                <div className="inv-block-title">{block.title}</div>
                <div className="inv-block-text">{block.text}</div>
              </div>
            ))}
          </div>
        )}

        {invoice.terms.trim() ? (
          <div className="inv-terms">
            <strong>Payment terms:</strong> {invoice.terms.trim()}
          </div>
        ) : null}

        <div className="inv-end">
          <div className="inv-thanks">Thank you for your business.</div>
          {!isPro && (
            <div className="inv-watermark">
              Made with InvoicePilot · Free invoice generator
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
