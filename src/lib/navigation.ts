import { categories } from "@/lib/data/categories";
import type { CategorySlug } from "@/lib/types";

export const categoryHref = (slug: CategorySlug) => `/collections/${slug}`;
export const productHref = (slug: string) => `/products/${slug}`;
export const projectHref = (slug: string) => `/projects/${slug}`;

const pick = (slugs: CategorySlug[]) =>
  slugs.map((slug) => {
    const category = categories.find((c) => c.slug === slug);
    return { label: category?.name ?? slug, href: categoryHref(slug), tagline: category?.tagline ?? "" };
  });

export const megaMenu = [
  {
    title: "Planters & Pottery",
    href: categoryHref("planters-and-pottery"),
    links: pick([
      "aria-collection",
      "belleza-collection",
      "cubo-collection",
      "elegante-collection",
      "jumbo-planters",
      "sekkei-collection",
    ]),
  },
  {
    title: "Outdoor Living",
    href: categoryHref("garden-decor"),
    links: pick(["garden-decor", "garden-furniture", "bamboo-products", "garden-ponds", "waterfalls-and-fountains", "buddha-statues"]),
  },
  {
    title: "Rock & Theming",
    href: categoryHref("rock-work"),
    links: pick(["artificial-rocks", "rock-work", "theming", "climbing-walls"]),
  },
];

export const primaryNav = [
  { label: "Projects", href: "/projects" },
  { label: "Custom Projects", href: "/custom-projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/shop" },
      { label: "Planters & Pottery", href: categoryHref("planters-and-pottery") },
      { label: "Garden Ponds", href: categoryHref("garden-ponds") },
      { label: "Garden Décor", href: categoryHref("garden-decor") },
      { label: "Buddha Statues", href: categoryHref("buddha-statues") },
      { label: "Waterfalls & Fountains", href: categoryHref("waterfalls-and-fountains") },
    ],
  },
  {
    title: "Craft",
    links: [
      { label: "Rock Work", href: categoryHref("rock-work") },
      { label: "Artificial Rocks", href: categoryHref("artificial-rocks") },
      { label: "Theming", href: categoryHref("theming") },
      { label: "Climbing Walls", href: categoryHref("climbing-walls") },
      { label: "Custom Projects", href: "/custom-projects" },
      { label: "Projects & Gallery", href: "/projects" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About KNT", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "My account", href: "/account" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Admin (demo)", href: "/admin" },
    ],
  },
];
