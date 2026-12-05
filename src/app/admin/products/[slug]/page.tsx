import { Suspense } from "react";
import { AdminProductForm } from "@/components/admin/views/catalogue";
import { Skeleton } from "@/components/ui/badge";
import { products } from "@/lib/data/products";

export const metadata = { title: "Edit product" };

/** Prebuild a handful; the rest render on demand. */
export function generateStaticParams() {
  return products.slice(0, 12).map((p) => ({ slug: p.slug }));
}

export default function Page({ params }: PageProps<"/admin/products/[slug]">) {
  return (
    <Suspense fallback={<Skeleton className="h-[600px] rounded-xl" />}>
      <Loader params={params} />
    </Suspense>
  );
}

async function Loader({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <AdminProductForm slug={slug} />;
}
