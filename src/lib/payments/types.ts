import type { Order, SiteSettings } from "@/types";

/**
 * PLUGGABLE PAYMENT ARCHITECTURE
 * Every gateway implements this interface and registers itself in
 * `registry.ts`. Which gateways are OFFERED at checkout is decided by
 * `settings/payments.enabled` (dashboard toggle) — never by code changes.
 */
export interface PaymentInitResult {
  /** "redirect" sends the customer to `url`; "offline" confirms immediately (COD / bank transfer) */
  kind: "redirect" | "offline";
  url?: string;
  /** Provider-side reference stored on the order */
  ref?: string;
  /** Extra instructions to show the customer (e.g. bank accounts) */
  instructions?: { ar: string; en: string };
}

export interface PaymentProvider {
  id: "cod" | "bank_transfer" | "stripe" | "paypal";
  label: { ar: string; en: string };
  /** A provider can be enabled in settings but unavailable (missing env keys) */
  isConfigured(): boolean;
  /** Called by the checkout Server Action after the order document is created */
  init(order: Order, settings: SiteSettings, returnUrl: string): Promise<PaymentInitResult>;
}
