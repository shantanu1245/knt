import type { Metadata } from "next";
import { BrandStory } from "@/components/home/brand-story";
import { CategoryRail } from "@/components/home/category-rail";
import { Craftsmanship } from "@/components/home/craftsmanship";
import { CustomShowcase } from "@/components/home/custom-showcase";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { Hero } from "@/components/home/hero";
import { ProjectsPreview, SocialGallery, TrustedBy, WhyChooseKnt } from "@/components/home/home-sections";
import { ProductShowcase } from "@/components/home/product-showcase";
import { bestSellers, newArrivals } from "@/lib/services/catalogue";
import { editorialImages } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Premium Planters, Garden Décor & Rock Work",
    description:
      "Crafting spaces, inspiring nature. Shop artistic FRP planters, garden ponds, Buddha statues and waterfalls, or commission rock work and themed environments from KNT Creations, Pune.",
    path: "/",
    image: editorialImages.heroPatio,
  }),
  title: { absolute: "KNT Creations — Crafting Spaces. Inspiring Nature." },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <CategoryRail />
      <ProductShowcase
        className="py-24 lg:py-36"
        eyebrow="Best sellers"
        title="Signature pieces."
        description="A curated edit of planters, statues and décor from across the KNT catalogue."
        products={bestSellers}
        href="/shop?sort=featured"
        cta="Shop best sellers"
      />
      <BrandStory />
      <Craftsmanship />
      <ProductShowcase
        className="pb-24 lg:pb-36"
        eyebrow="New arrivals"
        title="Fresh from the studio."
        description="Recently added designs across our collections."
        products={newArrivals}
        href="/shop?sort=newest"
        cta="Shop new arrivals"
        layout="rail"
      />
      <CustomShowcase />
      <ProjectsPreview />
      <WhyChooseKnt />
      <TrustedBy />
      <SocialGallery />
    </>
  );
}
