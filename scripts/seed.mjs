/**
 * One-time bootstrap for a NEW CLIENT project:
 *   1. Fill .env with the client's Firebase credentials
 *   2. node scripts/seed.mjs
 * Writes the default settings bundle + a starter homepage layout.
 * Safe to re-run: it never overwrites existing documents.
 */
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync, existsSync } from "node:fs";

// Minimal .env loader (no dependency needed)
if (existsSync(".env")) {
  for (const line of readFileSync(".env", "utf8").split("\n")) {
    const m = line.match(/^\s*([\w.]+)\s*=\s*"?(.*?)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
    privateKey: (process.env.FIREBASE_ADMIN_PRIVATE_KEY ?? "").replace(/\\n/g, "\n"),
  }),
});
const db = getFirestore();

// Keep in sync with src/lib/settings/defaults.ts
const settings = {
  store: {
    name: { ar: "متجرك", en: "Your Store" },
    tagline: { ar: "أهلاً بك في متجرك الجديد", en: "Welcome to your new store" },
    logoUrl: "", faviconUrl: "", email: "store@example.com", phone: "", whatsapp: "",
    address: { ar: "", en: "" }, social: {},
    currency: "EGP", currencyDisplay: "symbol",
    defaultLocale: "ar", enabledLocales: ["ar", "en"],
    maintenanceMode: false, comingSoonMode: false,
    announcementBar: { enabled: false, text: { ar: "", en: "" }, dismissible: true },
  },
  commerce: {
    taxRate: 0, taxIncludedInPrices: true, minOrderTotal: 0,
    guestCheckout: true, reviewsRequireApproval: true, lowStockThreshold: 5,
  },
  payments: {
    enabled: ["cod"],
    cod: { extraFee: 0, label: { ar: "الدفع عند الاستلام", en: "Cash on delivery" } },
    bankTransfer: { instructions: { ar: "", en: "" }, accounts: [] },
  },
};

const homeSections = [
  { type: "hero_slider", order: 0, visible: true, props: { slides: [], autoplayMs: 6000 } },
  { type: "featured_products", order: 1, visible: true,
    props: { heading: { ar: "منتجات مميزة", en: "Featured" }, source: "featured", limit: 8, columns: 4 } },
  { type: "latest_products", order: 2, visible: true,
    props: { heading: { ar: "وصل حديثاً", en: "New arrivals" }, source: "latest", limit: 8, columns: 4 } },
  { type: "newsletter", order: 3, visible: true,
    props: { heading: { ar: "اشترك في النشرة", en: "Join our newsletter" },
             subheading: { ar: "كن أول من يعرف عن العروض", en: "Be first to hear about offers" } } },
];

async function run() {
  for (const [id, data] of Object.entries(settings)) {
    const ref = db.collection("settings").doc(id);
    if (!(await ref.get()).exists) {
      await ref.set(data);
      console.log(`✔ settings/${id} created`);
    } else console.log(`• settings/${id} exists — skipped`);
  }

  const sectionsRef = db.collection("pages").doc("home").collection("sections");
  if ((await sectionsRef.limit(1).get()).empty) {
    for (const s of homeSections) {
      await sectionsRef.add({ ...s, updatedAt: Date.now() });
    }
    console.log(`✔ homepage layout created (${homeSections.length} sections)`);
  } else console.log("• homepage sections exist — skipped");

  console.log("\nSeed complete. Open the Admin Dashboard to brand the store.");
}

run().catch((e) => { console.error(e); process.exit(1); });
