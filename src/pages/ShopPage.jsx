import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, searchProducts } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import {
  Container,
  ProductCard,
  SecondaryButton,
  SectionHeading,
} from '@/components/common';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPack, setSelectedPack] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const { addToCart } = useCart();

  const categories = useMemo(
    () => ['All', ...new Set(PRODUCTS.map((item) => item.category).filter(Boolean))],
    []
  );

  const packSizes = useMemo(
    () => ['All', ...new Set(PRODUCTS.map((item) => item.packSize).filter(Boolean))],
    []
  );

  const filteredProducts = useMemo(() => {
    let list = searchProducts(query);

    if (selectedCategory !== 'All') {
      list = list.filter((item) => item.category === selectedCategory);
    }

    if (selectedPack !== 'All') {
      list = list.filter((item) => item.packSize === selectedPack);
    }

    if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [query, selectedCategory, selectedPack, sortBy]);

  const handleQueryChange = (event) => {
    const nextValue = event.target.value;
    setQuery(nextValue);
    if (nextValue.trim()) {
      setSearchParams({ q: nextValue });
    } else {
      setSearchParams({});
    }
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedPack('All');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-cream-alt)] py-12 sm:py-16">
        <Container size="xl">
          <SectionHeading
            eyebrow="T TONIC Store"
            title="Shop T Tonic Chai Masala"
            subtitle="Order authentic 100g packs crafted from our three-generation family recipe in Hyderabad, India."
          />
        </Container>
      </section>

      <section className="pt-10 sm:pt-12">
        <Container size="xl">
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 shadow-[var(--shadow-xs)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={handleQueryChange}
                  placeholder="Search Chai Masala, 100g, Hyderabad..."
                  aria-label="Filter products"
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream)] py-2.5 pl-10 pr-9 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => handleQueryChange({ target: { value: '' } })}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-muted)]">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Filter:</span>
                </div>

                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-[var(--radius-full)] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCategory === category
                        ? 'bg-[var(--color-primary)] text-[var(--color-surface)]'
                        : 'border border-[var(--color-border)] bg-[var(--color-bg-cream)] text-[var(--color-text-primary)] hover:border-[var(--color-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                ))}

                {packSizes.map((pack) => (
                  <button
                    key={pack}
                    type="button"
                    onClick={() => setSelectedPack(pack)}
                    className={`rounded-[var(--radius-full)] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedPack === pack
                        ? 'bg-[var(--color-secondary)] text-[var(--color-text-primary)]'
                        : 'border border-[var(--color-border)] bg-[var(--color-bg-cream)] text-[var(--color-text-primary)] hover:border-[var(--color-secondary)]'
                    }`}
                  >
                    {pack === 'All' ? 'All Sizes' : pack}
                  </button>
                ))}

                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  aria-label="Sort products"
                  className="rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs font-medium text-[var(--color-text-muted)]">
            <span>
              Showing {filteredProducts.length} of {PRODUCTS.length} product
              {PRODUCTS.length === 1 ? '' : 's'}
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={(selected) => addToCart(selected, 1)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
              <h3 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                No Matching Products
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                No products matched your current search or filter selection.
              </p>
              <div className="mt-6">
                <SecondaryButton variant="outline" onClick={resetFilters}>
                  Reset Filters
                </SecondaryButton>
              </div>
            </div>
          )}

          <div className="mt-14 rounded-[var(--radius-xl)] border border-[var(--color-secondary)]/45 bg-[var(--color-primary-dark)] p-8 text-[var(--color-text-inverse)] sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <span className="text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-light)]">
                  B2B & Wholesale
                </span>
                <h2 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-semibold">
                  Ordering for a Café, Hotel, Supermarket, or Distribution?
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-inverse)]/80">
                  Connect directly with our trade and bulk desk for commercial quantities and territory enquiries.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <SecondaryButton
                  variant="gold"
                  to="/bulk-orders"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Bulk Orders
                </SecondaryButton>
                <SecondaryButton variant="light" to="/distributors">
                  Become a Distributor
                </SecondaryButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
