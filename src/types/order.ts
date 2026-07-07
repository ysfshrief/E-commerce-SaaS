import type { LocalizedText } from "./product";

export type OrderStatus =
  | "pending" | "confirmed" | "processing"
  | "shipped" | "delivered" | "cancelled" | "refunded";

export type PaymentStatus = "unpaid" | "paid" | "refunded" | "failed";

export interface OrderItem {
  productId: string;
  variantId?: string;
  title: LocalizedText;
  imageUrl?: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  options?: Record<string, string>;
}

export interface Address {
  fullName: string;
  phone: string;
  country: string;
  city: string;
  area?: string;
  street: string;
  building?: string;
  notes?: string;
}

export interface Order {
  id: string;
  number: number;             // human-friendly sequential number
  customerId: string | null;  // null = guest
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  tax: number;
  total: number;
  currency: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentProviderId: string;  // "cod" | "stripe" | ...
  paymentRef?: string;
  shippingAddress: Address;
  shippingMethodId: string;
  timeline: Array<{ status: OrderStatus; at: number; note?: string }>;
  createdAt: number;
  updatedAt: number;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percent" | "fixed" | "free_shipping";
  value: number;
  minOrderTotal: number;
  maxUses: number;
  usedCount: number;
  perCustomerLimit: number;
  startsAt: number;
  endsAt: number;
  active: boolean;
}
