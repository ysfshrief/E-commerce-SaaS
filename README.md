# E-Commerce Starter Kit — Joe Industries

White-label e-commerce template (Next.js 15 + TypeScript + Tailwind + Firebase).
**Nothing business-specific lives in code.** Store name, logo, colors, fonts,
currency, contact info, homepage layout — all of it is Firestore data edited
from the Admin Dashboard.

The single constant: the "Designed & Developed by: Youssef Shrief — Joe Industries"
credit (`src/config/developer.ts`), rendered by `DeveloperCredit` in every footer.
Copy your processed logo to `public/joe-industries-logo.png` (same file used in Compunil).

---

## New client in 6 steps

1. **Duplicate the repo** (GitHub → Use this template / fork / copy the ZIP).
2. **Create a Firebase project** for the client:
   - Enable **Authentication** → Email/Password
   - Enable **Firestore** (production mode)
   - Enable **Storage**
   - Project Settings → add a **Web App** → copy the config values
   - Project Settings → Service Accounts → **Generate new private key**
3. **Fill `.env`** from `.env.example` (the only file that changes per client).
4. **Publish the rules**: paste `firestore.rules` and `storage.rules` in the
   Firebase console (Rules tab) — and don't forget to press **Publish**.
   Import `firestore.indexes.json` or create the 4 indexes from the console.
5. **Seed**: `npm install` then `npm run seed`
6. **Deploy on Vercel**: import the repo, paste the same `.env` values in
   Project → Settings → Environment Variables. For `FIREBASE_ADMIN_PRIVATE_KEY`,
   paste the key with `\n` intact inside quotes.

Then open the Admin Dashboard and brand everything: name, logo, colors, fonts,
currency, shipping zones, payment methods, homepage sections.

## Local development

```bash
npm install
cp .env.example .env   # fill it
npm run seed
npm run dev            # http://localhost:3000 → redirects to /ar
```

## Architecture (Module 0 — Template Core)

```
src/
├── app/
│   ├── [locale]/            # ar / en routes, RTL/LTR automatic
│   │   ├── layout.tsx       # metadata + theme + fonts ← Firestore
│   │   └── page.tsx         # homepage ← Section Builder documents
│   └── globals.css          # variables only, zero brand colors
├── components/
│   ├── sections/            # Homepage Builder blocks + registry
│   ├── providers/           # ThemeProvider (dark/light/system)
│   ├── StoreFooter.tsx      # settings-driven footer
│   └── DeveloperCredit.tsx  # Joe Industries credit (the one constant)
├── config/developer.ts
├── lib/
│   ├── firebase/            # client SDK + Admin SDK
│   ├── settings/            # cached settings engine + revalidateTag
│   ├── theme/               # theme doc → CSS variables at runtime
│   ├── payments/            # pluggable providers (COD / Bank / Stripe / PayPal)
│   └── i18n/                # dictionaries ar/en
└── types/                   # the data contract for the whole kit
```

### Key mechanisms

- **Settings engine** — `getSettings()` reads `settings/*` docs, deep-merges
  over safe defaults, cached with `unstable_cache` + tag `site-settings`.
  Dashboard saves call `revalidateSettings()` → changes are live instantly,
  no redeploy.
- **Runtime theming** — the theme doc becomes CSS variables in `<head>`;
  Tailwind colors all point at variables, so the client's palette and fonts
  are dashboard-editable.
- **Homepage Builder** — `pages/home/sections/*` documents rendered through
  `SECTION_REGISTRY`. New section type = one component + one registry entry.
- **Payments** — implement `PaymentProvider`, register it, toggle it from
  settings. Adding Paymob/Fawry later touches exactly two files.

## Firestore collections

| Collection | Purpose |
|---|---|
| `settings/{store,theme,seo,commerce,payments,shipping}` | all business config |
| `pages/home/sections/*` | homepage builder |
| `products`, `categories`, `brands` | catalog |
| `products/{id}/reviews` | reviews (moderated) |
| `orders`, `coupons` | commerce |
| `customers/{uid}`, `admins/{uid}` | users & roles |
| `newsletter`, `activity_log` | misc |

---

Designed & Developed by: **Youssef Shrief — Joe Industries**
