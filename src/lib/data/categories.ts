import { mediaUrl } from "@/lib/media";
import type { Category, CategorySlug } from "@/lib/types";

const plantersHighlights = [
  "Weather resistant & 100% waterproof",
  "Anti-ageing, corrosion resistant & durable",
  "UV resistant & maintenance free",
  "No cracking, warping or splitting",
  "Custom-made designs in attractive shapes, textures & colours",
];

const collectionDescription = (name: string) =>
  `The ${name} collection from KNT Creations' planters and pottery range — modern, ethnic and contemporary forms for exteriors and interiors, made to look and feel high-end.`;

/**
 * Category tree verified against the existing kntcreations.com catalogue.
 * "Fibreglass planters" is intentionally modelled as a material filter
 * (all KNT planters are FRP) rather than a duplicate category.
 */
export const categories: Category[] = [
  {
    slug: "planters-and-pottery",
    name: "Planters & Pottery",
    tagline: "Planters that look like art",
    description:
      "Creative, functional planters and pottery for exteriors and interiors. Available in modern, ethnic and contemporary designs, each design is detailed to match your needs and fine tastes — enhancing the design quotient of gardens and interiors alike.",
    highlights: plantersHighlights,
    image: mediaUrl("slider-1.jpg"),
    purchaseMode: "buy",
  },
  {
    slug: "aria-collection",
    name: "Aria Collection",
    tagline: "Hanging & wall-mounted forms",
    description: collectionDescription("Aria"),
    highlights: plantersHighlights,
    image: mediaUrl("aria-img/06.jpg"),
    parent: "planters-and-pottery",
    purchaseMode: "buy",
  },
  {
    slug: "belleza-collection",
    name: "Belleza Collection",
    tagline: "Sculpted rounds, bowls & urns",
    description: collectionDescription("Belleza"),
    highlights: plantersHighlights,
    image: mediaUrl("belleza-img/42.jpg"),
    parent: "planters-and-pottery",
    purchaseMode: "buy",
  },
  {
    slug: "cubo-collection",
    name: "Cubo Collection",
    tagline: "Architectural cubes & troughs",
    description: collectionDescription("Cubo"),
    highlights: plantersHighlights,
    image: mediaUrl("cubo-img/24.jpg"),
    parent: "planters-and-pottery",
    purchaseMode: "buy",
  },
  {
    slug: "elegante-collection",
    name: "Elegante Collection",
    tagline: "Tall statement planters",
    description: collectionDescription("Elegante"),
    highlights: plantersHighlights,
    image: mediaUrl("elegante-img/05.jpg"),
    parent: "planters-and-pottery",
    purchaseMode: "buy",
  },
  {
    slug: "jumbo-planters",
    name: "Jumbo Planters",
    tagline: "Monumental planters for large spaces",
    description: collectionDescription("Jumbo"),
    highlights: plantersHighlights,
    image: mediaUrl("jumbo-img/04.jpg"),
    parent: "planters-and-pottery",
    purchaseMode: "buy",
  },
  {
    slug: "sekkei-collection",
    name: "Sekkei Collection",
    tagline: "Stone, bamboo & textured finishes",
    description: collectionDescription("Sekkei"),
    highlights: plantersHighlights,
    image: mediaUrl("sekkei-img/17.jpg"),
    parent: "planters-and-pottery",
    purchaseMode: "buy",
  },
  {
    slug: "garden-ponds",
    name: "Garden Ponds",
    tagline: "Leak-proof ponds from 65 to 300 litres",
    description:
      "Garden ponds bring a complete zen look and feel to your garden, tying its décor together. Completely leak-proof, they double as a fish pond or bird bath and can attract beautiful birds. Choose from small 65-litre ponds to large 300-litre ponds to suit your garden.",
    highlights: [
      "Lightweight & easy to install",
      "Anti-ageing, corrosion resistant & durable",
      "Low maintenance — no cracking, warping or splitting",
      "Custom-made designs in multiple capacities",
    ],
    image: mediaUrl("gardenponds-img/11.jpg"),
    purchaseMode: "buy",
  },
  {
    slug: "garden-decor",
    name: "Garden Décor",
    tagline: "From Japanese fountains to pergolas",
    description:
      "Make your garden the most beautiful space in your home. From Japanese fountains to gazebos and pergolas, our garden décor is made for outdoor use from high-quality materials that stay beautiful for a long time. Elegant standard designs, or custom designs on request.",
    highlights: [
      "Lightweight & easy to install",
      "Anti-ageing, corrosion resistant & durable",
      "Low maintenance — no cracking, warping or splitting",
      "Custom-made designs",
    ],
    image: mediaUrl("gardendecor-img/06.jpg"),
    purchaseMode: "buy",
  },
  {
    slug: "garden-furniture",
    name: "Garden Furniture",
    tagline: "Tables, seating & benches",
    description:
      "Garden tables, teapoys, chairs, benches and seating from the KNT Creations garden décor range — designed for outdoor living and finished to withstand the elements.",
    highlights: [
      "Made for outdoor use",
      "Anti-ageing, corrosion resistant & durable",
      "Low maintenance",
    ],
    image: mediaUrl("gardendecor-img/30.jpg"),
    parent: "garden-decor",
    purchaseMode: "buy",
  },
  {
    slug: "bamboo-products",
    name: "Bamboo Products",
    tagline: "Railings, bridges & panels",
    description:
      "Bamboo-effect railings, bridges and panels from the KNT Creations garden décor range — bringing an organic, Japanese-inspired character to gardens and terraces.",
    highlights: ["Made for outdoor use", "Low maintenance", "Custom-made designs"],
    image: mediaUrl("gardendecor-img/02.jpg"),
    parent: "garden-decor",
    purchaseMode: "buy",
  },
  {
    slug: "buddha-statues",
    name: "Buddha Statues",
    tagline: "Serenity for indoor & outdoor spaces",
    description:
      "Elevate indoor and outdoor décor with a Buddha statue — a presence that invokes calm and divinity. Masterfully made with the sensibilities of believers in mind, in polyester resin and fibreglass for stability and durability, and priced to suit varied budgets.",
    highlights: [
      "Light yet strong & easy to install",
      "Anti-ageing, corrosion resistant & durable",
      "Anti-decay & anti-UV damage",
      "No cracking, warping or splitting",
    ],
    image: mediaUrl("buddhastatues-img/25.jpg"),
    purchaseMode: "buy",
  },
  {
    slug: "waterfalls-and-fountains",
    name: "Waterfalls & Fountains",
    tagline: "The calm of moving water",
    description:
      "Waterfall features instantly elevate any indoor or outdoor environment, bringing a feeling of peace and calm. Made from high-quality materials and custom-made to fit the décor of your space, they look and stay beautiful for a long time.",
    highlights: [
      "Light yet strong & easy to install",
      "Leak-proof, anti-decay & anti-UV damage",
      "Minimal maintenance",
      "No cracking, warping or splitting",
    ],
    image: mediaUrl("waterfalls-img/05.jpg"),
    purchaseMode: "buy",
  },
  {
    slug: "artificial-rocks",
    name: "Artificial Rocks",
    tagline: "Moulded from real rock",
    description:
      "Rock work is our forte. Our artificial rocks are moulded from real rock, duplicating every nick, crack and crevice. Use them to masterfully conceal piping, plumbing, vents, motors and utility boxes without affecting their function.",
    highlights: [
      "Light yet strong & easy to install",
      "Realistic texture & zero maintenance",
      "Anti-decay & anti-UV damage",
      "No cracking, warping or splitting",
    ],
    image: mediaUrl("artificialrocks-img/07.jpg"),
    purchaseMode: "buy",
  },
  {
    slug: "rock-work",
    name: "Rock Work",
    tagline: "Rock panels, cladding & installations",
    description:
      "Over the years we have developed some of the most beautiful and innovative artificial rock designs and features — rock panels, waterfalls and wall cladding. Our designers create on-trend moulds that are as close to nature as possible. Every installation is made to order.",
    highlights: [
      "Designed and installed to order",
      "Realistic texture & zero maintenance",
      "Anti-decay & anti-UV damage",
    ],
    image: mediaUrl("rockwork-img/01.jpg"),
    purchaseMode: "quote",
  },
  {
    slug: "theming",
    name: "Theming & Custom Projects",
    tagline: "Turnkey themed environments",
    description:
      "KNT Creations offers turnkey theming solutions. Combining expertise in design, sculpture, rock making, painting and prototyping, we create themed environments for exhibitions, gardens, outdoor venues, restaurants, lounges, sports bars, mazes and more.",
    highlights: [
      "Original concepts from our designers",
      "Design, sculpture, rock making & painting in-house",
      "Interiors and exteriors",
    ],
    image: mediaUrl("theming-img/19.jpg"),
    purchaseMode: "quote",
  },
  {
    slug: "climbing-walls",
    name: "Climbing Walls",
    tagline: "Climbing walls & rope adventures",
    description:
      "KNT has manufactured and installed climbing wall products since the early 2000s. Climbing walls and rope adventures are offered through our dedicated brand, KNT Climbing.",
    highlights: ["Manufacturing and installation", "Indoor and outdoor walls", "Rope adventures"],
    image: mediaUrl("gallery/06.jpg"),
    purchaseMode: "quote",
    externalUrl: "https://www.kntclimbing.com/",
  },
];

const categoryMap = new Map(categories.map((category) => [category.slug, category]));

export function getCategory(slug: string): Category | undefined {
  return categoryMap.get(slug as CategorySlug);
}

export function getChildCategories(slug: CategorySlug): Category[] {
  return categories.filter((category) => category.parent === slug);
}

export const topLevelCategories = categories.filter((category) => !category.parent);

/** Slugs that include a category itself and all of its children. */
export function expandCategory(slug: CategorySlug): CategorySlug[] {
  return [slug, ...getChildCategories(slug).map((child) => child.slug)];
}
