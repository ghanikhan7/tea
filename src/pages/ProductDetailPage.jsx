import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { getProductBySlug } from '@/data/products';
import { siteConfig } from '@/data/siteConfig';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatters';
import {
  Container,
  PrimaryButton,
  ProductVisualFrame,
  SecondaryButton,
  WhatsAppButton,
} from '@/components/common';

const TABS = [
  { id: 'overview', label: 'Overview & Benefits' },
  { id: 'details', label: 'Ingredients & Nutrition' },
  { id: 'usage', label: 'How to Use & Storage' },
  { id: 'b2b', label: 'Bulk & Distribution' },
];

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) {
    return (
      <section className="py-20">
        <Container size="md" className="text-center">
          <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--color-text-primary)]">
            Product Not Found
          </h1>
          <p className="mt-3 text-base text-[var(--color-text-secondary)]">
            The requested product could not be located in the T TONIC catalogue.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <PrimaryButton to="/shop">Visit Shop</PrimaryButton>
            <SecondaryButton variant="outline" to="/">
              Back to Home
            </SecondaryButton>
          </div>
        </Container>
      </section>
    );
  }

  const gallery = product.gallery?.length
    ? product.gallery
    : product.image
      ? [{ id: 'front', label: 'Front Pack', src: product.image, alt: product.name, fit: 'contain' }]
      : [];

  const activeMedia = gallery[selectedImageIndex] || gallery[0] || null;
  const formattedPrice = formatPrice(product.price);

  const handleBuyNow = () => {
    addToCart(product, quantity, { openDrawer: false });
    navigate('/checkout');
  };

  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-3.5">
        <Container size="xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
            <Link to="/" className="hover:text-[var(--color-primary)]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link to="/shop" className="hover:text-[var(--color-primary)]">
              Shop
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[var(--color-text-primary)]">{product.name}</span>
          </nav>
        </Container>
      </div>

      <section className="pt-10 sm:pt-14">
        <Container size="xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Gallery Column */}
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[#EFEFEF] shadow-[var(--shadow-card)]">
                <ProductVisualFrame
                  imageSrc={activeMedia?.src || product.image}
                  imageAlt={activeMedia?.alt || `${product.name} ${product.packSize}`}
                  packSize={product.packSize}
                  title={product.name}
                  fit={activeMedia?.fit || 'contain'}
                  aspectRatio="4/5"
                />
              </div>

              {gallery.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {gallery.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedImageIndex(index)}
                      className={`overflow-hidden rounded-[var(--radius-md)] border bg-[#EFEFEF] transition-all cursor-pointer ${
                        selectedImageIndex === index
                          ? 'border-[var(--color-primary)] ring-2 ring-[var(--color-secondary)]/50'
                          : 'border-[var(--color-border)] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        className={`aspect-square w-full ${
                          item.fit === 'cover' ? 'object-cover' : 'object-contain p-1.5'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details Column */}
            <div className="min-w-0 lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                {product.category} · {product.origin}
              </span>

              <h1 className="mt-2 font-[var(--font-display)] text-[length:var(--text-4xl)] font-bold leading-[var(--leading-tight)] text-[var(--color-text-primary)]">
                {product.name}
              </h1>

              <p className="mt-2 font-[var(--font-display)] text-lg italic text-[var(--color-primary)]">
                {siteConfig.brand.tagline}
              </p>

              <div className="mt-6 border-y border-[var(--color-border)] py-4">
                <span className="block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-muted)]">
                  Pricing
                </span>
                <span className="mt-1 block font-[var(--font-display)] text-2xl sm:text-3xl font-semibold text-[var(--color-primary)]">
                  {formattedPrice || 'Price Confirmed at Order / Enquiry'}
                </span>
              </div>

              <p className="mt-6 text-base leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)]">
                {product.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-muted)]">
                    Net Weight
                  </span>
                  <div className="mt-2 inline-flex items-center rounded-[var(--radius-sm)] border-2 border-[var(--color-primary)] bg-[var(--color-primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)]">
                    {product.packSize}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-muted)]">
                    Shelf Life
                  </span>
                  <span className="mt-2 inline-block py-2 text-sm font-medium text-[var(--color-text-primary)]">
                    {product.shelfLife}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <span className="block text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-muted)]">
                  Quantity
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)]">
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      aria-label="Decrease quantity"
                      className="px-4 py-3 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-12 text-center text-sm font-semibold text-[var(--color-text-primary)]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => prev + 1)}
                      aria-label="Increase quantity"
                      className="px-4 py-3 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <PrimaryButton
                  size="lg"
                  fullWidth
                  leftIcon={<ShoppingBag className="h-4 w-4" />}
                  onClick={() => addToCart(product, quantity)}
                >
                  Add to Cart
                </PrimaryButton>
                <SecondaryButton
                  variant="gold"
                  size="lg"
                  fullWidth
                  onClick={handleBuyNow}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Proceed to Checkout
                </SecondaryButton>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  variant="inline"
                  label="Enquire on WhatsApp"
                  message={`Hello T TONIC team, I am interested in ${product.name} (${product.packSize}).`}
                />
                <SecondaryButton variant="outline" size="sm" to="/bulk-orders">
                  Request Bulk Pricing
                </SecondaryButton>
              </div>

              <ul className="mt-8 space-y-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                {product.verifiedHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--color-text-primary)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Information Tabs */}
          <div className="mt-14 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
            <div className="flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-4">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-[var(--radius-sm)] px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[var(--color-primary)] text-[var(--color-surface)]'
                      : 'bg-[var(--color-bg-cream)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-cream-alt)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-6 text-sm sm:text-base leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)]">
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                      Key Benefits (On Pack)
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {product.keyBenefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2 text-sm text-[var(--color-text-primary)]">
                          <Check className="h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] p-5">
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                      Manufacturer Details
                    </h3>
                    <p className="mt-2 text-sm">
                      <strong>Manufactured By:</strong> {product.manufacturer}
                    </p>
                    <p className="mt-1 text-sm">
                      <strong>Location:</strong> {product.origin}
                    </p>
                    <p className="mt-1 text-sm">
                      <strong>Declarations:</strong> {product.certifications.join(' · ')}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'details' && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                      Ingredient List
                    </h3>
                    <ul className="mt-3 grid grid-cols-2 gap-2.5">
                      {product.ingredients.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] px-3 py-2 text-sm font-medium text-[var(--color-text-primary)]"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                      Nutritional Info (Approx. per 100 g)
                    </h3>
                    <div className="mt-3 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)]">
                      <table className="w-full text-left text-sm">
                        <tbody className="divide-y divide-[var(--color-border)]">
                          {product.nutritionalInfo.map((row) => (
                            <tr key={row.label} className="bg-[var(--color-bg-cream)]/60">
                              <td className="px-4 py-2.5 font-medium text-[var(--color-text-primary)]">{row.label}</td>
                              <td className="px-4 py-2.5 text-right font-semibold text-[var(--color-primary)]">
                                {row.value}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'usage' && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                      How to Use
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {product.howToUse.map((step) => (
                        <li key={step} className="flex items-start gap-2 text-sm text-[var(--color-text-primary)]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                      Storage Instructions & Expiry
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-primary)]">
                      {product.storage.map((line) => (
                        <li key={line} className="flex items-center gap-2">
                          <Check className="h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                        <span>Expiry: {product.shelfLife}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'b2b' && (
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="max-w-xl">
                    <p>
                      Planning commercial orders for supermarkets, hotels, restaurants, cafés, or regional
                      distribution? Submit a B2B request for tailored trade terms and supply schedules.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <PrimaryButton to="/bulk-orders">Bulk Order Enquiry</PrimaryButton>
                    <SecondaryButton variant="outline" to="/distributors">
                      Become a Distributor
                    </SecondaryButton>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
