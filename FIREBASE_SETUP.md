# Firebase setup (Stage 2 — not started)

> Do not implement until Stage 2 is approved.

1. Create a Firebase project (region `asia-south1` recommended for India) and a Web app.
2. Enable **Authentication** (Email/Password; optionally Google and phone OTP).
3. Create **Cloud Firestore** in production mode.
4. Enable **Storage** for product/project media.
5. Create a service account for the Admin SDK; store its credentials only as server env vars (see `.env.example`).
6. Set admin custom claims (`{ role: "admin" }`) via a one-off Admin SDK script.

## Proposed collections

| Collection | Notes |
| --- | --- |
| `products` | catalogue (from `lib/data/products.ts` shape, real prices/SKUs from KNT) |
| `categories` | category tree |
| `projects` | portfolio |
| `users/{uid}` | profile; sub-collections `addresses`, `wishlist`, `cart` |
| `orders` | created server-side after payment verification; status timeline |
| `enquiries`, `quotes`, `customProjects`, `returnRequests`, `newsletter` | form submissions |
| `content` | banners, homepage sections, settings |

## Wiring

Replace the implementations behind: `CatalogueRepository` (`lib/services/catalogue.ts`), `submitDemoForm` (`lib/services/demo-api.ts`), `demoAuth` / stores in `lib/stores/`. Component APIs stay the same.
