export type TemplateId = "classic" | "modern" | "minimal";

export type DiscountType = "none" | "percent" | "fixed";

export interface Sender {
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
}

export interface Client {
  name: string;
  email: string;
  address: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export interface Invoice {
  template: TemplateId;
  accent: string;
  logo: string;
  sender: Sender;
  client: Client;
  number: string;
  /** YYYY-MM-DD */
  issueDate: string;
  /** YYYY-MM-DD */
  dueDate: string;
  currency: string;
  poNumber: string;
  items: LineItem[];
  discountType: DiscountType;
  discountValue: number;
  taxLabel: string;
  taxRate: number;
  paymentDetails: string;
  notes: string;
  terms: string;
}

export interface Totals {
  subtotal: number;
  discount: number;
  taxable: number;
  tax: number;
  total: number;
}
