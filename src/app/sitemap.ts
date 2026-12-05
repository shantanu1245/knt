import type { MetadataRoute } from "next";
import { categories } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import { projects } from "@/lib/data/projects";
import { categoryHref, productHref, projectHref } from "@/lib/navigation";
import { siteUrl } from "@/lib/seo";

const staticRoutes = ["/", "/shop", "/projects", "/custom-projects", "/about", "/contact", "/faq"];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;
  return [
    ...staticRoutes.map((path) => ({ url: url(path), changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.8 })),
    ...categories.map((c) => ({ url: url(categoryHref(c.slug)), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...projects.map((p) => ({ url: url(projectHref(p.slug)), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...products.map((p) => ({ url: url(productHref(p.slug)), changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
