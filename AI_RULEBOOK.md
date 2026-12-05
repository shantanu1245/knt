# AI & Contributor Rulebook

These rules apply to every change, human or AI.

1. **Honesty first.** Never invent products, prices, statistics, certifications, testimonials or specifications. Unverified values must be labelled sample data (`isSampleData`, "sample" in UI).
2. **Inspect before modifying.** Read the existing component, store or schema before changing it; reuse rather than duplicate.
3. **Strict TypeScript.** No `any`, no `@ts-ignore`. `npm run typecheck` must pass.
4. **Lint clean.** `npm run lint` must pass, including React Compiler purity rules.
5. **Tests.** Add or update Vitest tests for business logic (pricing, queries, schemas, stores). `npm test` must pass.
6. **Production build.** `npm run build` must succeed before merging.
7. **Separation of concerns.** UI in `components/`, data in `lib/data/`, business logic in `lib/services/`, persistence in `lib/stores/`, validation in `lib/validation/`.
8. **Every control works.** No dead buttons. Provide loading, empty, error and success states.
9. **Demo transparency.** Anything simulated (payments, auth, admin saves, form sending) must say so in the UI. Never imply a payment happened.
10. **Secrets.** Never hardcode secrets or commit `.env*` files (only `.env.example`). Server secrets never get a `NEXT_PUBLIC_` prefix.
11. **Validation.** All forms use Zod schemas from `lib/validation`; Stage 2 must re-validate on the server.
12. **Accessibility.** Labels for every input, visible focus, keyboard support, `aria-live` for async results, alt text, reduced-motion respect, colour contrast.
13. **Responsive.** Test 375px, 768px and ≥1280px; no horizontal overflow.
14. **Performance.** Prefer Server Components; keep client islands small; lazy-load heavy media; avoid layout thrash in animations.
15. **SEO.** Use `pageMetadata()` for every public page; structured data only with genuine information.
16. **Next.js 16 conventions.** Read `node_modules/next/dist/docs` before using an API; respect `cacheComponents` Suspense rules.
17. **Git hygiene.** Small, logical commits with clear messages. No force-push, history rewrite or branch deletion without explicit approval.
18. **Ask before deleting** important files or data.
19. **Privacy.** No personal data in URLs; third-party embeds (maps) load only on user action.
20. **Stage discipline.** Do not begin Stage 2 (Firebase, Razorpay, real orders) without explicit approval.
