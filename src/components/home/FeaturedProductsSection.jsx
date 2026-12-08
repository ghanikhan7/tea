import { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatters';
import {
  Container,
  PrimaryButton,
  ProductVisualFrame,
  SecondaryButton,
  SectionHeading,
} from '@/components/common';

export default function FeaturedProductsSection() {
  const product = PRODUCTS[0];
  const gallery = product.gallery?.length
    ? product.gallery
    : [{ id: 'front', label: 'Front Pack', src: product.image, alt: product.name, fit: 'contain' }];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const activePhoto = gallery[selectedIndex] || gallery[0];
  const formattedPrice = formatPrice(product.price);

  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
      <Container size="xl">
        <SectionHeading
          eyebrow="Signature Offering"
          title="T Tonic Chai Masala"
          subtitle="Crafted for daily household brewing as well as cafés, restaurants, and retail partners."
        />

        <div className="mt-12 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] shadow-[var(--shadow-card)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Media Column — min-w-0 & overflow-hidden prevent aspect-ratio grid overlap */}
            <div className="min-w-0 overflow-hidden border-b border-[var(--color-border)] bg-[#EFEFEF] p-5 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r flex flex-col justify-center">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[#EFEFEF]">
                <ProductVisualFrame
                  imageSrc={activePhoto?.src || product.image}
                  imageAlt={activePhoto?.alt || `${product.name} ${product.packSize}`}
                  packSize={product.packSize}
                  title={product.name}
                  fit={activePhoto?.fit || 'contain'}
                  aspectRatio="4/5"
                />
              </div>

              {gallery.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {gallery.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`group overflow-hidden rounded-[var(--radius-md)] border bg-[#EFEFEF] text-left transition-all cursor-pointer ${
                        selectedIndex === idx
                          ? 'border-[var(--color-primary)] ring-2 ring-[var(--color-secondary)]/55'
                          : 'border-[var(--color-border-strong)] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        className={`aspect-square w-full ${
                          item.fit === 'cover' ? 'object-cover' : 'object-contain p-1'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Product Info Column */}
            <div className="min-w-0 flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-[var(--radius-full)] bg-[var(--color-primary)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-inverse)]">
                    {product.packSize} Pack
                  </span>
                  <span className="inline-flex items-center rounded-[var(--radius-full)] border border-[var(--color-secondary)]/55 bg-[var(--color-secondary-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-secondary-dark)]">
                    {product.origin}
                  </span>
                </div>

                <h3 className="mt-4 font-[var(--font-display)] text-2xl sm:text-3xl font-semibold text-[var(--color-text-primary)]">
                  {product.name}
                </h3>

                <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)]">
                  {product.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--color-border)] pt-5">
                  {product.verifiedHighlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-text-primary)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[var(--color-border)] pt-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-muted)]">
                      Net Weight · {product.packSize}
                    </span>
                    <span className="mt-0.5 block font-[var(--font-display)] text-xl sm:text-2xl font-semibold text-[var(--color-primary)]">
                      {formattedPrice || 'Price Confirmed on Order / Enquiry'}
                    </span>
                  </div>

                  <div className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)]">
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      aria-label="Decrease quantity"
                      className="px-3.5 py-2.5 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-10 text-center text-sm font-semibold text-[var(--color-text-primary)]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => prev + 1)}
                      aria-label="Increase quantity"
                      className="px-3.5 py-2.5 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <PrimaryButton
                    size="lg"
                    leftIcon={<ShoppingBag className="h-4 w-4" />}
                    onClick={() => addToCart(product, quantity)}
                  >
                    Add to Cart
                  </PrimaryButton>
                  <SecondaryButton
                    variant="outline"
                    size="lg"
                    to={`/product/${product.slug}`}
                  >
                    View Product Details
                  </SecondaryButton>
                  <SecondaryButton
                    variant="ghost"
                    size="lg"
                    to="/bulk-orders"
                  >
                    Bulk Enquiry
                  </SecondaryButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
