import {
  BrandExperienceSection,
  BrandStorySection,
  BulkOrderSection,
  DistributorSection,
  FeaturedProductsSection,
  HeroSection,
  ProductBenefitsSection,
} from '@/components/home';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStorySection />
      <FeaturedProductsSection />
      <ProductBenefitsSection />
      <BrandExperienceSection />
      <DistributorSection />
      <BulkOrderSection />
    </>
  );
}
