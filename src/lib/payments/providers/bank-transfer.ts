import type { PaymentProvider } from "../types";

export const bankTransferProvider: PaymentProvider = {
  id: "bank_transfer",
  label: { ar: "تحويل بنكي", en: "Bank transfer" },
  isConfigured: () => true,
  async init(order, settings) {
    const { instructions, accounts } = settings.payments.bankTransfer;
    const list = accounts
      .map((a) => `${a.bankName} — ${a.accountName} — ${a.iban}`)
      .join("\n");
    return {
      kind: "offline",
      ref: `BT-${order.number}`,
      instructions: {
        ar: `${instructions.ar}\n${list}`.trim(),
        en: `${instructions.en}\n${list}`.trim(),
      },
    };
  },
};
