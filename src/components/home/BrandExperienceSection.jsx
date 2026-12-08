import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { siteConfig } from '@/data/siteConfig';
import { lifestyleImages } from '@/utils/brandAssets';
import { Container, PrimaryButton, SectionHeading } from '@/components/common';

export default function BrandExperienceSection() {
  const product = PRODUCTS[0];
  const experiencePhoto = lifestyleImages.experience || lifestyleImages.story || lifestyleImages.hero;

  const brewSteps = [
    {
      step: '01',
      title: '100 to 150 ml Hot Boiling Brew',
      detail: product.howToUse[0],
    },
    {
      step: '02',
      title: 'Blend to Taste With Milk',
      detail: product.howToUse[1],
    },
    {
      step: '03',
      title: 'Versatile Everyday Seasoning',
      detail: `${product.howToUse[2]} — enjoy Chai ka Asli Tonic at home or in hospitality service.`,
    },
  ];

  return (
    <section className="bg-[var(--color-surface)] py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
      <Container size="xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="How to Use · Indian Chai Culture"
              title="The Daily Chai Ritual, Elevated"
              subtitle={`From quiet morning cups to welcoming evening gatherings, ${siteConfig.brand.name} honours the timeless comfort of Indian chai.`}
            />

            <ol className="mt-8 space-y-5">
              {brewSteps.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] p-4 sm:p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-primary)] font-[var(--font-display)] text-sm font-semibold text-[var(--color-text-inverse)]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-[var(--leading-normal)] text-[var(--color-text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <PrimaryButton to="/shop" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Order 100g Pack
              </PrimaryButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream-alt)] shadow-[var(--shadow-card)]">
              {experiencePhoto ? (
                <img
                  src={experiencePhoto}
                  alt="Indian masala chai pouring into a terracotta kulhad with rising steam"
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <div className="aspect-[4/5] w-full bg-[var(--color-bg-cream-alt)]" />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-[var(--radius-md)] border border-[var(--color-secondary)]/35"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
