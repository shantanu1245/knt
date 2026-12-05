# CLAUDE.md

@AGENTS.md

Project-specific guidance for Claude Code. Follow [AI_RULEBOOK.md](AI_RULEBOOK.md) for every change.

- **Stage:** Stage 1 (frontend only) is complete. Do not add Firebase, Razorpay or any backend until Stage 2 is approved.
- **Commands:** `npm run dev`, `npm run check` (typecheck + lint + test), `npm run build`.
- **Data:** genuine content lives in `src/lib/data/company.ts`, `categories.ts`, `catalogue-source.ts`, `projects.ts`. Generated sample commerce values are in `products.ts` (deterministic; use `>>>` for unsigned shifts).
- **Seams for Stage 2:** `lib/services/catalogue.ts` (repository), `lib/services/demo-api.ts` (submissions), `lib/stores/*` (persistence), `lib/stores/session-store.ts` (auth).
- **Next 16 gotchas:** read params/searchParams inside `<Suspense>`; dynamic routes need `generateStaticParams`; `PageProps<"/route">` is a global type; error boundaries receive `{ error, retry }`.
- **Brand:** forest `#263C30`, botanical `#526B50`, sage `#899783`, ivory `#F7F5EF`, sand `#D9CCB5`, bronze `#A8875A`, charcoal `#292D29`; Cormorant Garamond + Manrope.
