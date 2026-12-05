# Security

## Stage 1 posture

- No backend, no secrets, no real authentication, no payment processing. Demo state lives in `localStorage` and is validated on read (`createPersistentStore` type guards).
- Security headers (`next.config.ts`): `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, restrictive `Permissions-Policy`; `poweredByHeader` disabled.
- Post-login redirects go through `safeRedirect()` (same-site relative paths only).
- External links use `rel="noopener noreferrer"`. The Google map loads only after the visitor clicks.
- JSON-LD is serialised with `jsonLdString()` (escapes `<`) before `dangerouslySetInnerHTML`.
- The checkout never asks for card numbers.

## Stage 2 requirements

1. **Authentication:** Firebase Auth; verify ID tokens server-side; session cookies `HttpOnly`, `Secure`, `SameSite=Lax`.
2. **Authorisation:** admin routes gated by Firebase custom claims checked on the server (middleware/proxy + every Server Action). Never trust client role flags.
3. **Firestore rules:** users read/write only their own profile, addresses, wishlist and orders; orders are created only by the server after payment verification; catalogue is public-read, admin-write.
4. **Validation:** re-run the shared Zod schemas in every Server Action / Route Handler; recompute prices and totals server-side from the catalogue.
5. **Payments:** create Razorpay orders server-side; verify `razorpay_signature` with HMAC-SHA256 and the webhook signature with the webhook secret; make order creation idempotent.
6. **Abuse protection:** rate-limit forms and auth endpoints; add CAPTCHA (e.g. App Check / reCAPTCHA Enterprise) to public forms.
7. **Headers:** add a Content-Security-Policy (nonce-based) once third-party scripts (Razorpay, analytics) are known; add HSTS at the edge.
8. **Secrets:** only in the hosting provider's encrypted env settings; rotate on exposure.
9. **Uploads:** Storage rules restricting type/size; scan or re-encode images.

## Reporting

Report vulnerabilities privately to KNT Creations (see the Contact page) rather than opening a public issue.
