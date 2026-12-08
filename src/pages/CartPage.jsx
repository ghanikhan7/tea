import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatters';
import {
  Container,
  PrimaryButton,
  ProductVisualFrame,
  SecondaryButton,
  SectionHeading,
} from '@/components/common';

export default function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    hasUnpricedItems,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const formattedSubtotal = formatPrice(subtotal);

  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-cream-alt)] py-12 sm:py-16">
        <Container size="xl">
          <SectionHeading
            eyebrow="Your Order Bag"
            title="Shopping Cart"
            subtitle="Review your selected T TONIC packs before proceeding to checkout."
          />
        </Container>
      </section>

      <section className="pt-10 sm:pt-12">
        <Container size="xl">
          {items.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center shadow-[var(--shadow-card)]">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream)] text-[var(--color-primary)]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-[var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                Your Cart is Currently Empty
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                Add T Tonic Chai Masala (100g) to begin your order, or reach out for bulk quantities.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <PrimaryButton to="/shop">Explore Shop</PrimaryButton>
                <SecondaryButton variant="outline" to="/bulk-orders">
                  Bulk Enquiries
                </SecondaryButton>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                {items.map((item) => {
                  const unitPrice = formatPrice(item.price);
                  const lineTotal =
                    typeof item.price === 'number'
                      ? formatPrice(item.price * item.quantity)
                      : null;

                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-xs)] sm:flex-row sm:items-center"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        className="w-28 shrink-0 overflow-hidden rounded-[var(--radius-md)]"
                      >
                        <ProductVisualFrame
                          imageSrc={item.image}
                          imageAlt={item.name}
                          packSize={item.packSize}
                          title={item.name}
                          aspectRatio="1/1"
                          compact
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <Link
                            to={`/product/${item.slug}`}
                            className="font-[var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-primary)]"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                            Pack Size: {item.packSize}
                            {unitPrice ? ` · ${unitPrice} / pack` : ''}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-5 sm:justify-end">
                          <div className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream)]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-3 py-2 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <span className="min-w-10 text-center text-sm font-semibold text-[var(--color-text-primary)]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-3 py-2 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="min-w-24 text-right font-[var(--font-display)] text-lg font-semibold text-[var(--color-primary)]">
                            {lineTotal || 'On Request'}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="rounded-[var(--radius-sm)] p-2 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <SecondaryButton variant="ghost" to="/shop">
                    Continue Shopping
                  </SecondaryButton>
                  <SecondaryButton variant="outline" size="sm" onClick={clearCart}>
                    Clear Cart
                  </SecondaryButton>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
                  <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                    Order Summary
                  </h2>

                  <div className="mt-5 space-y-3 border-y border-[var(--color-border)] py-4 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--color-text-secondary)]">Total Packs</span>
                      <span className="font-semibold text-[var(--color-text-primary)]">{itemCount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--color-text-secondary)]">Subtotal</span>
                      <span className="font-semibold text-[var(--color-text-primary)]">
                        {hasUnpricedItems ? 'Confirmed at Checkout' : formattedSubtotal}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <PrimaryButton
                      fullWidth
                      size="lg"
                      to="/checkout"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      Proceed to Checkout
                    </PrimaryButton>
                    <SecondaryButton variant="outline" fullWidth to="/bulk-orders">
                      Need Bulk Pricing?
                    </SecondaryButton>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
