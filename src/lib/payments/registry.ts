import "server-only";
import type { PaymentProvider } from "./types";
import type { SiteSettings } from "@/types";
import { codProvider } from "./providers/cod";
import { bankTransferProvider } from "./providers/bank-transfer";
import { stripeProvider } from "./providers/stripe";
import { paypalProvider } from "./providers/paypal";

const ALL: PaymentProvider[] = [codProvider, bankTransferProvider, stripeProvider, paypalProvider];

/** To add a gateway (Paymob, Fawry, ...): implement PaymentProvider, add it here. Done. */
export function availableProviders(settings: SiteSettings): PaymentProvider[] {
  return ALL.filter((p) => settings.payments.enabled.includes(p.id) && p.isConfigured());
}

export function getProvider(id: string): PaymentProvider {
  const p = ALL.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown payment provider: ${id}`);
  return p;
}
