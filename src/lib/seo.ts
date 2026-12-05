import type { Metadata } from "next";
import { company } from "@/lib/data/company";
import { startingPrice } from "@/lib/services/catalogue";
import type { Product } from "@/lib/types";

export const siteUrl = company.siteUrl.replace(/\/$/, "");

export function pageMetadata({
  title,
  description,
  path,
  image,
  noIndex,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${company.shortName}`,
      description,
      url: path,
      siteName: company.shortName,
      type: "website",
      locale: "en_IN",
      images: image ? [{ url: image }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

export function organizationJsonLd() {
  const { address } = company;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    alternateName: [company.shortName, company.formerName],
    url: siteUrl,
    foundingDate: String(company.foundedYear),
    email: company.emails[0].address,
    telephone: company.phones[0].display,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.line1}, ${address.line2}`,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.pincode,
      addressCountry: "IN",
    },
    sameAs: company.social.map((s) => s.href),
  };
}

/**
 * Product structured data uses only genuine fields (name, image, category,
 * brand). Offers are intentionally omitted in Stage 1 because prices are
 * demonstration values; add them in Stage 2 from the live catalogue.
 */
export function productJsonLd(product: Product, categoryName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    category: categoryName,
    brand: { "@type": "Brand", name: company.shortName },
    manufacturer: { "@type": "Organization", name: company.legalName },
    url: `${siteUrl}/products/${product.slug}`,
    ...(product.isSampleData ? {} : { sku: product.sku, offers: { "@type": "Offer", priceCurrency: "INR", price: startingPrice(product) } }),
  };
}

/** Serialises JSON-LD safely for a <script> tag (escapes `<`). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
