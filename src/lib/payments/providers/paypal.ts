import type { PaymentProvider } from "../types";

const BASE = process.env.PAYPAL_SANDBOX === "true"
  ? "https://api-m.sandbox.paypal.com"
  : "https://api-m.paypal.com";

async function paypalToken(): Promise<string> {
  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");
  const res = await fetch(`${BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) throw new Error(`PayPal auth error: ${await res.text()}`);
  return ((await res.json()) as { access_token: string }).access_token;
}

export const paypalProvider: PaymentProvider = {
  id: "paypal",
  label: { ar: "باي بال", en: "PayPal" },
  isConfigured: () => !!process.env.PAYPAL_CLIENT_ID && !!process.env.PAYPAL_CLIENT_SECRET,
  async init(order, _settings, returnUrl) {
    const token = await paypalToken();
    const res = await fetch(`${BASE}/v2/checkout/orders`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{
          reference_id: order.id,
          amount: { currency_code: order.currency, value: order.total.toFixed(2) },
        }],
        application_context: {
          return_url: `${returnUrl}?status=success&order=${order.id}`,
          cancel_url: `${returnUrl}?status=cancel&order=${order.id}`,
        },
      }),
    });
    if (!res.ok) throw new Error(`PayPal error: ${await res.text()}`);
    const data = (await res.json()) as { id: string; links: Array<{ rel: string; href: string }> };
    const approve = data.links.find((l) => l.rel === "approve");
    return { kind: "redirect", url: approve?.href, ref: data.id };
  },
};
