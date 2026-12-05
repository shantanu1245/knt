import { Skeleton } from "@/components/ui/badge";

/** Loading state for the product browser (Suspense fallback). */
export function BrowserSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-14" aria-busy="true" aria-label="Loading products">
      <div className="hidden space-y-4 lg:block">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-10" />
        ))}
      </div>
      <div>
        <Skeleton className="h-11 rounded-full" />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[4/5] rounded-lg" />
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-5 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
