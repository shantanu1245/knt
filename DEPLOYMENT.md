# Deployment

## Requirements

Node.js 20+ (22 LTS recommended).

## Build

```bash
npm ci
npm run check
npm run build
npm start
```

## Hosting

Any Next.js 16 host works (Vercel, Firebase App Hosting, Node server). Set environment variables from `.env.example` in the host's encrypted settings — never commit them.

| Variable | Stage | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 1 | canonical origin for metadata/sitemap |
| `NEXT_PUBLIC_MEDIA_BASE_URL` | 1 | image origin |
| Firebase / Razorpay vars | 2 | see FIREBASE_SETUP.md, PAYMENT_SETUP.md |

## Pre-launch checklist

- Replace all sample prices, SKUs, dimensions, weights and stock with KNT-approved data; remove the demo notice.
- Confirm WhatsApp number, opening hours and email routing with KNT.
- Host images on a CDN with a valid TLS chain and re-enable Next image optimisation (`images.unoptimized: false`).
- Complete Stage 2 security items in SECURITY.md.
- Submit `sitemap.xml` to Google Search Console.
