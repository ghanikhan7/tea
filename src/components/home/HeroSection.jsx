import { motion as Motion } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { siteConfig } from '@/data/siteConfig';
import { lifestyleImages } from '@/utils/brandAssets';
import { Container, PrimaryButton, ProductVisualFrame, SecondaryButton } from '@/components/common';

export default function HeroSection() {
  const featuredProduct = PRODUCTS[0];
  const heroPhoto = lifestyleImages.hero || lifestyleImages.experience;

  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-primary-dark)] text-[var(--color-text-inverse)]">
      {heroPhoto && (
        <div className="pointer-events-none absolute inset-0">
          <img
            src={heroPhoto}
            alt="Freshly brewed Indian chai steaming in a warm brass and ceramic setting"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-dark)] via-[var(--color-primary-dark)]/92 to-[var(--color-primary-dark)]/75" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-secondary)] to-transparent opacity-60"
      />

      <Container size="2xl" className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-[var(--color-secondary)]/55 bg-[var(--color-primary)]/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-light)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.brand.heritage} · {siteConfig.brand.location}</span>
            </div>

            <h1 className="mt-6 font-[var(--font-display)] text-[length:var(--text-display)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-[var(--color-text-inverse)]">
              {siteConfig.brand.tagline}
            </h1>

            <p className="mt-3 font-[var(--font-display)] text-xl sm:text-2xl italic text-[var(--color-secondary-light)]">
              {featuredProduct.name} — {featuredProduct.packSize} Pack
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-[var(--leading-relaxed)] text-[var(--color-text-inverse)]/85">
              Crafted in {siteConfig.brand.location} from a cherished three-generation family recipe,{' '}
              {siteConfig.brand.name} blends six natural spices with no caffeine added—for discerning homes as well as
              retail, hotel, restaurant, and wholesale partners.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <SecondaryButton
                variant="gold"
                size="lg"
                to="/shop"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Shop Now
              </SecondaryButton>

              <SecondaryButton
                variant="light"
                size="lg"
                to="/distributors"
              >
                Become a Distributor
              </SecondaryButton>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--color-secondary)]/30 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--color-text-inverse)]/85">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--color-secondary-light)]" aria-hidden="true" />
                <span>No Caffeine Added</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--color-text-inverse)]/85">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--color-secondary-light)]" aria-hidden="true" />
                <span>Made in {siteConfig.brand.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--color-text-inverse)]/85">
                <Sparkles className="h-4 w-4 shrink-0 text-[var(--color-secondary-light)]" aria-hidden="true" />
                <span>Women Owned Business</span>
              </div>
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="mx-auto max-w-md rounded-[var(--radius-xl)] border border-[var(--color-secondary)]/45 bg-[var(--color-surface)] p-4 sm:p-5 shadow-[var(--shadow-lg)]">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[#EFEFEF]">
                <ProductVisualFrame
                  imageSrc={featuredProduct.image}
                  imageAlt={`${featuredProduct.name} ${featuredProduct.packSize}`}
                  packSize={featuredProduct.packSize}
                  title={featuredProduct.name}
                  fit="contain"
                  aspectRatio="4/5"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                    Signature Blend · {featuredProduct.packSize}
                  </span>
                  <span className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                    {featuredProduct.name}
                  </span>
                </div>
                <PrimaryButton size="sm" to={`/product/${featuredProduct.slug}`}>
                  View Pack
                </PrimaryButton>
              </div>
            </div>
          </Motion.div>
        </div>
      </Container>
    </section>
  );
}
