import { ArrowRight, MapPin, Sparkles, UserCheck } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { lifestyleImages } from '@/utils/brandAssets';
import {
  Container,
  PrimaryButton,
  SecondaryButton,
  SectionHeading,
} from '@/components/common';

export default function OurStoryPage() {
  const storyPhoto = lifestyleImages.story || lifestyleImages.experience;
  const culturePhoto = lifestyleImages.experience || lifestyleImages.hero;

  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-primary-dark)] py-16 sm:py-20 text-[var(--color-text-inverse)]">
        <Container size="xl">
          <SectionHeading
            theme="dark"
            eyebrow="Our Story"
            title="A Three-Generation Family Recipe"
            subtitle={`Born in ${siteConfig.brand.location} and co-founded by ${siteConfig.brand.coFounder}, ${siteConfig.brand.name} carries forward an authentic household chai tradition.`}
          />
        </Container>
      </section>

      <section className="py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
        <Container size="xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream-alt)] shadow-[var(--shadow-card)]">
                {storyPhoto ? (
                  <img
                    src={storyPhoto}
                    alt="T Tonic Chai Masala pouch photographed in Hyderabad"
                    className="aspect-[4/5] sm:aspect-[4/3] w-full object-cover object-center"
                  />
                ) : (
                  <div className="aspect-[4/3] w-full bg-[var(--color-bg-cream-alt)]" />
                )}
              </div>
            </div>

            <div className="min-w-0 space-y-5 lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                Heritage & Origin
              </span>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--color-text-primary)]">
                From Family Kitchens to Modern Indian Shelves
              </h2>
              <p className="text-base leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)]">
                Every household in India remembers the aroma of evening chai bringing generations together. For our
                family, that daily ritual revolved around a carefully balanced chai masala recipe handed down across
                three generations.
              </p>
              <p className="text-base leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)]">
                Co-founded by <strong className="text-[var(--color-text-primary)]">{siteConfig.brand.coFounder}</strong>{' '}
                and crafted by{' '}
                <strong className="text-[var(--color-text-primary)]">{siteConfig.brand.manufacturer}</strong> in{' '}
                {siteConfig.brand.location}, {siteConfig.brand.name} is a women-owned Indian business bringing that
                exact home-crafted spirit in a 100g pack designed for today&rsquo;s homes, cafés, restaurants, and
                retail partners.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <UserCheck className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                  <span className="mt-2 block text-xs uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-muted)]">
                    Co-Founder
                  </span>
                  <span className="mt-0.5 block font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                    {siteConfig.brand.coFounder}
                  </span>
                </div>
                <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <MapPin className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                  <span className="mt-2 block text-xs uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-muted)]">
                    Crafted By
                  </span>
                  <span className="mt-0.5 block font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                    {siteConfig.brand.manufacturer} · Hyderabad
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
        <Container size="xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.brand.tagline}</span>
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--color-text-primary)]">
                Honouring Indian Tea Culture
              </h2>
              <p className="text-base leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)]">
                Chai is more than a beverage—it is a moment of pause, warmth, and hospitality. Blending ginger,
                cardamom, cinnamon, cloves, black pepper, and black cardamom with no caffeine added,{' '}
                {siteConfig.brand.name} brings consistency and character to every pour.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <PrimaryButton to="/shop" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Shop T Tonic (100g)
                </PrimaryButton>
                <SecondaryButton variant="outline" to="/distributors">
                  Partner With Us
                </SecondaryButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream-alt)] shadow-[var(--shadow-card)]">
                {culturePhoto ? (
                  <img
                    src={culturePhoto}
                    alt="Steaming golden chai pouring into a terracotta kulhad"
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="aspect-[4/3] w-full bg-[var(--color-bg-cream-alt)]" />
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
