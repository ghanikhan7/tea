import { Check, Leaf, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { Container, SectionHeading } from '@/components/common';

const PILLARS = [
  {
    icon: Leaf,
    title: '6 Natural Spices',
    description:
      'Formulated solely with Ginger, Cardamom, Cinnamon, Cloves, Black Pepper, and Black Cardamom.',
  },
  {
    icon: Sparkles,
    title: 'Key Everyday Benefits',
    description:
      'Helps in relieving stress, refreshing mood, increasing metabolism, and boosting everyday energy.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean & Safe Declaration',
    description:
      'No caffeine added, no artificial flavours, no added preservatives, 100% vegetarian, and FSSAI licensed.',
  },
  {
    icon: Sun,
    title: 'Women Owned · Made in India',
    description:
      'Crafted by Archana Foods in Somajiguda, Hyderabad and sealed in a 100g pack with a 12-month shelf life.',
  },
];

export default function ProductBenefitsSection() {
  const product = PRODUCTS[0];

  return (
    <section className="bg-[var(--color-bg-cream-alt)] py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
      <Container size="xl">
        <SectionHeading
          eyebrow="Natural · Safe · Healthy"
          title="Verified Ingredients & Benefits"
          subtitle="Every claim and spice listed below reflects what is printed directly on the official T Tonic Chai Masala 100g pack."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] transition-all duration-[var(--duration-base)] hover:border-[var(--color-secondary)] hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-secondary)]/50 bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[var(--leading-normal)] text-[var(--color-text-secondary)]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-xs)]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                Ingredient List (On Pack)
              </span>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {product.ingredients.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-full)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream)] px-3.5 py-1.5 text-sm font-medium text-[var(--color-text-primary)]"
                  >
                    <Check className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                Quality Badges
              </span>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {product.certifications.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-[var(--radius-full)] bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-primary)]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
