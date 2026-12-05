# KNT Creations — Website (Stage 1: frontend)

Premium storefront and brand site for **KNT Creations India Pvt. Ltd.** — planters, garden décor, rock work, theming and climbing walls, crafted in Pune since 1998.

> **Stage 1 is a frontend demonstration.** Cart, checkout, accounts, enquiries and the admin dashboard run entirely in the browser. No payment is taken, no account is created on a server and no form is sent to KNT Creations. Prices, SKUs, dimensions, weights and stock are **sample values** and are labelled as such in the UI.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional — defaults work for local dev
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` / `npm start` | Production build / serve |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | ESLint (Next + React Compiler rules) |
| `npm test` | Vitest unit + component tests |
| `npm run check` | typecheck + lint + test |

## What's inside

- **Storefront** — home, shop (search, filters, sort, load more), 17 collection pages, 390 product pages, quick view, wishlist, cart drawer & page, 3-step demo checkout with confirmation.
- **Brand** — About (timeline, craft), Projects gallery (masonry, filters, lightbox) + project pages, Custom Projects brief, Contact (business & product enquiry forms, click-to-load map, WhatsApp), FAQ (genuine Q&A, FAQPage schema).
- **Customer account (demo)** — sign in / register / forgot / reset, dashboard, profile, address book, orders with tracking, cancellations & return requests.
- **Admin preview** — `/admin`: dashboard, reports, orders, products (add/edit with validation), categories, inventory, customers, enquiries, quotations, projects, banners, homepage content, settings. Sample data; nothing is saved.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — structure, data flow, Stage 2 seams
- [AI_RULEBOOK.md](AI_RULEBOOK.md) / [CLAUDE.md](CLAUDE.md) — rules for contributors and AI agents
- [SECURITY.md](SECURITY.md) — security model and Stage 2 requirements
- [FIREBASE_SETUP.md](FIREBASE_SETUP.md), [PAYMENT_SETUP.md](PAYMENT_SETUP.md), [DEPLOYMENT.md](DEPLOYMENT.md)

## Content provenance

Company details, timeline, client list, FAQ, commercial terms, category descriptions, product names and photographs come from the existing [kntcreations.com](https://kntcreations.com). Nothing else (statistics, certifications, testimonials) has been invented. See `src/lib/data/` — every sample value is marked `isSampleData` or commented as sample.
