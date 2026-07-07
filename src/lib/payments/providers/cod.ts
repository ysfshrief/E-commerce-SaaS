import type { PaymentProvider } from "../types";

export const codProvider: PaymentProvider = {
  id: "cod",
  label: { ar: "الدفع عند الاستلام", en: "Cash on delivery" },
  isConfigured: () => true,
  async init(order, settings) {
    const fee = settings.payments.cod.extraFee;
    return {
      kind: "offline",
      ref: `COD-${order.number}`,
      instructions: fee > 0
        ? { ar: `رسوم إضافية للدفع عند الاستلام: ${fee}`, en: `Cash-on-delivery fee: ${fee}` }
        : undefined,
    };
  },
};
