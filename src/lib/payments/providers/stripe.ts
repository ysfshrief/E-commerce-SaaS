import type { PaymentProvider } from "../types";
import { t } from "@/lib/utils";

/**
 * Stripe Checkout via plain REST (no SDK dependency needed at the core level).
 * Requires STRIPE_SECRET_KEY in .env — `isConfigured()` hides it otherwise,
 * so the template still builds and runs for clients who don't use Stripe.
 */
export const stripeProvider: PaymentProvider = {
  id: "stripe",
  label: { ar: "بطاقة بنكية (Stripe)", en: "Card (Stripe)" },
  isConfigured: () => !!process.env.STRIPE_SECRET_KEY,
  async init(order, settings, returnUrl) {
    const params = new URLSearchParams();
    params.set("mode", "payment");
    params.set("success_url", `${returnUrl}?status=success&order=${order.id}`);
    params.set("cancel_url", `${returnUrl}?status=cancel&order=${order.id}`);
    params.set("client_reference_id", order.id);
    params.set("customer_email", order.customerEmail);
    order.items.forEach((item, i) => {
      params.set(`line_items[${i}][quantity]`, String(item.quantity));
      params.set(`line_items[${i}][price_data][currency]`, order.currency.toLowerCase());
      params.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(item.unitPrice * 100)));
      params.set(`line_items[${i}][price_data][product_data][name]`, t(item.title, settings.store.defaultLocale));
    });

    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params,
    });
    if (!res.ok) throw new Error(`Stripe error: ${await res.text()}`);
    const session = (await res.json()) as { id: string; url: string };
    return { kind: "redirect", url: session.url, ref: session.id };
  },
};
