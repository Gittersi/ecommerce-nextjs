import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedProducts } from "@/components/home/featured-products";
import { FeaturesSection } from "@/components/home/features-section";
import { HeroSection } from "@/components/home/hero-section";
import { PromoSection } from "@/components/home/promo-section";
import { categories, products } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={products.slice(0, 4)} />
      <PromoSection />
      <FeaturesSection />
    </>
  );
}
