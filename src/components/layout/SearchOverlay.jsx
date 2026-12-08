import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchProducts } from '@/data/products';
import { formatPrice } from '@/utils/formatters';
import { Container, ProductVisualFrame } from '@/components/common';

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const matches = searchProducts(query);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    onClose();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
        >
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--color-text-primary)]/50 backdrop-blur-[2px]"
          />

          <Motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 border-b border-[var(--color-border-strong)] bg-[var(--color-surface)] py-6 shadow-[var(--shadow-lg)]"
          >
            <Container size="xl">
              <form onSubmit={handleSubmit} className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search T Tonic Chai Masala, 100g..."
                    className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream)] py-3 pl-11 pr-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/35"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-surface)] transition-colors hover:bg-[var(--color-primary-dark)] cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="rounded-[var(--radius-sm)] border border-[var(--color-border)] p-3 text-[var(--color-text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                  {query.trim() ? `Matching Results (${matches.length})` : 'Available Product'}
                </p>

                {matches.length > 0 ? (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {matches.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] p-3 transition-colors hover:border-[var(--color-secondary)]"
                      >
                        <div className="w-16 shrink-0 overflow-hidden rounded-[var(--radius-sm)]">
                          <ProductVisualFrame
                            imageSrc={product.image}
                            imageAlt={product.name}
                            packSize={product.packSize}
                            title={product.name}
                            aspectRatio="1/1"
                            compact
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="block text-[10px] font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                            {product.category} · {product.packSize}
                          </span>
                          <span className="mt-0.5 block truncate font-[var(--font-display)] text-base font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)]">
                            {product.name}
                          </span>
                          <span className="mt-0.5 block text-xs text-[var(--color-text-muted)]">
                            {formatPrice(product.price) || 'Price on Request'}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                    No matching products found for &ldquo;{query}&rdquo;. Try searching for &ldquo;Chai Masala&rdquo; or{' '}
                    <Link
                      to="/bulk-orders"
                      onClick={onClose}
                      className="font-semibold text-[var(--color-primary)] underline underline-offset-4"
                    >
                      submit a bulk enquiry
                    </Link>
                    .
                  </p>
                )}
              </div>
            </Container>
          </Motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
