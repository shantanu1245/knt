# Architecture

## Stack

Next.js 16 (App Router, Turbopack, `cacheComponents`), React 19 + React Compiler lint rules, TypeScript (strict), Tailwind CSS 4, Radix primitives in shadcn/ui-style components (`src/components/ui`), Lucide icons, Motion (`motion/react`), GSAP ScrollTrigger (brand-story timeline), Lenis smooth scroll, React Hook Form + Zod 4, Vitest + Testing Library.

## Folder layout

```
src/
  app/
    (site)/            public storefront (header/footer layout, page transition template)
      (auth)/          login, register, forgot/reset password
      account/         customer area (client-side demo guard)
      products/[slug]  collections/[slug]  projects/[slug]  checkout/ ...
    admin/             admin preview (own shell, noindex)
    sitemap.ts robots.ts not-found.tsx
  components/
    ui/                design-system primitives (Button, Dialog/Sheet, form controls…)
    layout/ home/ shop/ product/ cart/ checkout/ account/ auth/ projects/ forms/ admin/ motion/ media/
  lib/
    data/              genuine content + clearly marked sample data
    services/          catalogue repository, pricing, demo API (the Stage 2 seams)
    stores/            localStorage-backed demo stores (cart, wishlist, session, orders…)
    validation/        Zod schemas shared by every form
    hooks/ seo.ts navigation.ts media.ts utils.ts
```

## Layers

| Layer | Stage 1 | Stage 2 replacement |
| --- | --- | --- |
| UI (`components`, `app`) | Server Components by default; client islands for interaction | unchanged |
| Data access (`lib/services/catalogue.ts`) | `CatalogueRepository` backed by in-memory data | Firestore-backed repository with the same interface |
| Submissions (`lib/services/demo-api.ts`) | `submitDemoForm` simulates latency, stores in localStorage | Server Actions / Route Handlers writing to Firestore + email |
| State (`lib/stores`) | `createPersistentStore` + `useSyncExternalStore` | Firestore (cart, wishlist, orders) and Firebase Auth session |
| Pricing (`lib/services/pricing.ts`) | client calculation for display | **server-authoritative** totals before creating a Razorpay order |
| Validation (`lib/validation/schemas.ts`) | client UX | same schemas re-run on the server |

## Rendering notes (Next 16)

- `cacheComponents` is on: request data (`params`, `searchParams`) is read inside `<Suspense>` boundaries with skeleton fallbacks; dynamic routes export `generateStaticParams`.
- Client components that read `useSearchParams` are wrapped in `<Suspense>`.
- Storage-backed pages use `useHydrated()` to show skeletons instead of a misleading empty state before hydration.
- Images: `images.unoptimized` is on in Stage 1 because the source CDN's TLS chain fails server-side verification. Stage 2 should host media in Firebase Storage/CDN and re-enable optimisation.

## Motion

Lenis smooth scroll (disabled for reduced motion / coarse pointers), Motion reveals, staggered grids, text reveals, parallax, layout-animated filters, animated drawers/menus, a GSAP-pinned horizontal timeline (≥1024px only), page fade template. `MotionConfig reducedMotion="user"` plus a CSS reduced-motion override.
