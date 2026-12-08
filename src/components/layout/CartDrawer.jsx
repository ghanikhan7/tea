import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatters';
import { PrimaryButton, ProductVisualFrame, SecondaryButton } from '@/components/common';

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    hasUnpricedItems,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const formattedSubtotal = formatPrice(subtotal);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[var(--color-text-primary)]/50 backdrop-blur-[2px]"
          />

          <Motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--color-border)] bg-[var(--color-bg-cream)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)]">
                  Your Cart ({itemCount})
                </h2>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart"
                className="rounded-[var(--radius-sm)] border border-[var(--color-border)] p-2 text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-secondary-dark)]">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)]">
                    Your Cart is Empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[var(--color-text-secondary)]">
                    Explore T Tonic Chai Masala (100g) crafted from our three-generation family recipe.
                  </p>
                  <div className="mt-6">
                    <PrimaryButton to="/shop" onClick={closeDrawer}>
                      Shop Chai Masala
                    </PrimaryButton>
                  </div>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => {
                    const unitPrice = formatPrice(item.price);
                    const lineTotal =
                      typeof item.price === 'number'
                        ? formatPrice(item.price * item.quantity)
                        : null;

                    return (
                      <li
                        key={item.id}
                        className="flex gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]"
                      >
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="w-20 shrink-0 overflow-hidden rounded-[var(--radius-sm)]"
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

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                to={`/product/${item.slug}`}
                                onClick={closeDrawer}
                                className="font-[var(--font-display)] text-base font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-primary)]"
                              >
                                {item.name}
                              </Link>
                              <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                                Pack: {item.packSize}
                                {unitPrice ? ` · ${unitPrice} each` : ''}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="rounded-[var(--radius-sm)] p-1 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream)]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1.5 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="min-w-8 text-center text-xs font-semibold text-[var(--color-text-primary)]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="px-2.5 py-1.5 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="text-sm font-semibold text-[var(--color-primary)]">
                              {lineTotal || 'Price on Request'}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Total Packs</span>
                  <span className="font-semibold text-[var(--color-text-primary)]">{itemCount}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                    Estimated Subtotal
                  </span>
                  <span className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-primary)]">
                    {hasUnpricedItems ? 'Confirmed at Order Review' : formattedSubtotal}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <SecondaryButton variant="outline" to="/cart" fullWidth onClick={closeDrawer}>
                    View Cart
                  </SecondaryButton>
                  <PrimaryButton to="/checkout" fullWidth onClick={closeDrawer}>
                    Checkout
                  </PrimaryButton>
                </div>
              </div>
            )}
          </Motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
