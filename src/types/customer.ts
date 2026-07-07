import type { Address } from "./order";

export interface Customer {
  id: string;             // == Firebase Auth uid
  email: string;
  displayName: string;
  phone?: string;
  photoUrl?: string;
  addresses: Address[];
  wishlist: string[];     // product ids
  createdAt: number;
}

export type AdminRole = "owner" | "admin" | "editor" | "support";

export interface AdminUser {
  id: string;             // == Firebase Auth uid
  email: string;
  role: AdminRole;
  displayName: string;
  active: boolean;
  createdAt: number;
}
