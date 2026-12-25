import type { Invoice, OrderStatus, StockLevel } from "@/lib/data";

const buttonBase =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

/** Also for links that look like a button. */
export const buttonStyles = {
  primary: `${buttonBase} bg-brand text-on-brand hover:bg-brand-strong`,
  danger: `${buttonBase} bg-bad text-surface hover:opacity-90`,
  quiet: `${buttonBase} border border-line bg-surface text-ink hover:bg-sunken`,
};

export const controlStyle =
  "min-h-10 w-full rounded-md border bg-surface px-3 text-ink placeholder:text-muted aria-invalid:border-bad border-line";

export interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

export const tones = {
  brand: "bg-brand-soft text-brand-strong",
  good: "bg-good-soft text-good",
  warn: "bg-warn-soft text-warn",
  bad: "bg-bad-soft text-bad",
  quiet: "bg-sunken text-ink",
};
export type Tone = keyof typeof tones;

export const statusTones: Record<OrderStatus | StockLevel | Invoice["status"], Tone> = {
  New: "brand",
  Packing: "warn",
  Shipped: "good",
  Late: "bad",
  "In stock": "good",
  Low: "warn",
  Out: "bad",
  Paid: "good",
  Open: "brand",
  Overdue: "bad",
};
