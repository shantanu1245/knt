import { mediaUrl } from "@/lib/media";
import type { Project, ProjectType } from "@/lib/types";

/**
 * Portfolio entries built from genuine photographs on kntcreations.com
 * (Gallery, Rock Work and Theming pages). Titles come from the source
 * captions. Client names and locations are not published on the source,
 * so they are intentionally omitted.
 */

export const projectTypeLabels: Record<ProjectType, string> = {
  "garden-transformations": "Garden transformations",
  waterfalls: "Waterfalls",
  "rock-work": "Rock work",
  theming: "Theming",
  "climbing-walls": "Climbing walls",
  "outdoor-installations": "Outdoor installations",
  "custom-sculptures": "Custom sculptures",
  "planters-and-decor": "Planters & décor",
};

const gallery = (n: string) => mediaUrl(`gallery/${n}`);

export const projects: Project[] = [
  {
    slug: "rock-planters-and-waterfall",
    title: "Rock Planters & Waterfall",
    type: "waterfalls",
    images: [mediaUrl("rockwork-img/01.jpg"), mediaUrl("rockwork-img/02.jpg"), mediaUrl("rockwork-img/03.jpg")],
    summary: "Integrated artificial-rock planters with a cascading waterfall, moulded from real rock for a natural, variegated finish.",
  },
  {
    slug: "terrace-garden-rock-work",
    title: "Terrace Garden Rock Work",
    type: "garden-transformations",
    images: [mediaUrl("rockwork-img/05.jpg"), mediaUrl("rockwork-img/06.jpg")],
    summary: "Lightweight FRP rock work that transforms a terrace into a landscaped garden without the load of natural stone.",
  },
  {
    slug: "volcano-with-tunnels",
    title: "Volcano with Tunnels",
    type: "theming",
    images: [mediaUrl("rockwork-img/09.jpg"), mediaUrl("rockwork-img/10.jpg"), mediaUrl("rockwork-img/11.jpg")],
    summary: "A walk-through themed volcano with tunnels — sculpture, rock making and painting combined into one immersive feature.",
  },
  {
    slug: "zoo-rock-work",
    title: "Zoo Rock Work",
    type: "rock-work",
    images: [mediaUrl("rockwork-img/12.jpg"), mediaUrl("rockwork-img/13.jpg"), mediaUrl("rockwork-img/14.jpg"), mediaUrl("rockwork-img/15.jpg")],
    summary: "Naturalistic rock enclosures and a waterfall feature, finished with UV-resistant stains that are safe around water.",
  },
  {
    slug: "statue-and-cave",
    title: "Statue & Cave",
    type: "custom-sculptures",
    images: [mediaUrl("rockwork-img/04.jpg")],
    summary: "A sculpted statue set within a hand-finished rock cave — a custom piece combining figure work and rock work.",
  },
  {
    slug: "theme-rock-work",
    title: "Theme Rock Work",
    type: "rock-work",
    images: [mediaUrl("rockwork-img/07.jpg"), mediaUrl("rockwork-img/08.jpg")],
    summary: "Vertical rock formations and themed rock surfaces that conceal services while creating a dramatic backdrop.",
  },
  {
    slug: "stone-wall-feature",
    title: "Stone Wall Feature",
    type: "outdoor-installations",
    images: [mediaUrl("slider-4.jpg")],
    summary: "Textured FRP rock cladding used as a feature wall — realistic texture with zero maintenance.",
  },
  {
    slug: "coral-reef-theming",
    title: "Coral Reef Theming",
    type: "theming",
    images: [mediaUrl("theming-img/19.jpg"), mediaUrl("theming-img/20.jpg"), mediaUrl("theming-img/21.jpg")],
    summary: "Sculpted coral reef forms for an underwater-themed environment.",
  },
  {
    slug: "temple-theming",
    title: "Temple Theming",
    type: "theming",
    images: [mediaUrl("theming-img/35.JPG"), mediaUrl("theming-img/37.jpg"), mediaUrl("theming-img/38.JPG")],
    summary: "Temple domes and pillared structures with carved detailing, fabricated as lightweight themed elements.",
  },
  {
    slug: "igloo-dome",
    title: "Igloo Dome",
    type: "theming",
    images: [mediaUrl("theming-img/24.jpg"), mediaUrl("theming-img/25.JPG")],
    summary: "A themed igloo dome built for an immersive environment.",
  },
  {
    slug: "dolphin-fountain",
    title: "Dolphin Fountain",
    type: "waterfalls",
    images: [mediaUrl("theming-img/22.JPG"), mediaUrl("theming-img/23.jpg")],
    summary: "A sculpted dolphin water feature combining figure sculpture and fountain engineering.",
  },
  {
    slug: "climbing-walls",
    title: "Climbing Walls & Rope Adventures",
    type: "climbing-walls",
    images: [gallery("06.jpg")],
    summary: "Climbing walls have been part of KNT's work since the early 2000s, now offered through KNT Climbing.",
  },
  ...(
    [
      ["02.JPG", "waterfalls", "Twin Column Water Feature"],
      ["06.jpg", "climbing-walls", "Textured Climbing Wall"],
      ["09.jpg", "garden-transformations", "Rock Garden Grouping"],
      ["13.JPG", "garden-transformations", "Lawn Boulder Set"],
      ["18.jpg", "garden-transformations", "Buddha Pebble Garden"],
      ["14.JPG", "theming", "Restaurant Buddha & Bamboo Theming"],
      ["07.JPG", "custom-sculptures", "Guardian Lions"],
      ["10.JPG", "custom-sculptures", "Tree Stump Planter with Squirrel"],
      ["19.JPG", "custom-sculptures", "Gilded Buddha Sculpture"],
      ["15.JPG", "custom-sculptures", "White Standing Buddha"],
      ["16.JPG", "custom-sculptures", "White Draped Buddha"],
      ["17.JPG", "custom-sculptures", "White Meditating Buddha"],
      ["03.JPG", "planters-and-decor", "Colour-Finished Trough Planters"],
      ["04.jpg", "planters-and-decor", "Engraved Tall Planter"],
      ["05.JPG", "planters-and-decor", "Textured Column Planter"],
      ["08.JPG", "planters-and-decor", "Carved Planter Pair"],
      ["11.jpg", "planters-and-decor", "Bamboo Frame Planters"],
      ["12.JPG", "planters-and-decor", "Charcoal Bowl Planter"],
      ["01.jpg", "planters-and-decor", "Woven Stone Planter"],
    ] as const
  ).map(([file, type, title]): Project => ({
    slug: slugifyTitle(title),
    title,
    type,
    images: [gallery(file)],
    summary:
      "From the KNT Creations completed-work gallery. Further project details are available on request from our design studio.",
  })),
];

function slugifyTitle(title: string): string {
  return title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
