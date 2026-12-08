import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { lifestyleImages } from '@/utils/brandAssets';
import { Container, SecondaryButton, SectionHeading } from '@/components/common';

export default function BrandStorySection() {
  const storyPhoto = lifestyleImages.story || lifestyleImages.experience;

  return (
    <section className="bg-[var(--color-bg-cream)] py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
      <Container size="xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream-alt)] shadow-[var(--shadow-card)]">
              {storyPhoto ? (
                <img
                  src={storyPhoto}
                  alt="T Tonic Chai Masala pouch held in front of Charminar in Hyderabad"
                  className="aspect-[4/5] sm:aspect-[4/3] w-full object-cover object-center"
                />
              ) : (
                <div className="aspect-[4/3] w-full bg-[var(--color-bg-cream-alt)]" />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-[var(--radius-md)] border border-[var(--color-secondary)]/35"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Our Heritage"
              title="Three Generations of Chai Craftsmanship"
              subtitle={`Rooted in ${siteConfig.brand.location}, T TONIC carries forward a treasured family chai masala tradition.`}
            />

            <div className="mt-6 space-y-4 text-base leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)]">
              <p>
                Long before packaged blends lined store shelves, chai in our family home was prepared with patience,
                warmth, and a closely held three-generation recipe passed down across kitchen tables.
              </p>
              <p>
                Co-founded by{' '}
                <strong className="font-semibold text-[var(--color-text-primary)]">{siteConfig.brand.coFounder}</strong>{' '}
                and crafted by{' '}
                <strong className="font-semibold text-[var(--color-text-primary)]">{siteConfig.brand.manufacturer}</strong>{' '}
                in {siteConfig.brand.location}, {siteConfig.brand.name} is a proud women-owned Indian business bringing
                that authentic home-crafted standard to kitchens, cafés, hotels, and retail shelves in a sealed 100g
                pouch.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <SecondaryButton
                variant="outline"
                to="/our-story"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Read Our Full Story
              </SecondaryButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
