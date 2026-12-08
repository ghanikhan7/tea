import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/utils/formatters';
import PrimaryButton from './PrimaryButton';
import ProductVisualFrame from './ProductVisualFrame';
import SecondaryButton from './SecondaryButton';

export default function ProductCard({
  product,
  onAddToCart,
  aspectRatio = '4/5',
  className = '',
}) {
  const formattedPrice = formatPrice(product.price);

  return (
    <article
      className={[
        'group flex flex-col overflow-hidden',
        'bg-[var(--color-surface)] border border-[var(--color-border)]',
        'rounded-[var(--radius-lg)] shadow-[var(--shadow-card)]',
        'transition-all duration-[var(--duration-base)] ease-[var(--ease-elegant)]',
        'hover:border-[var(--color-secondary)]/70 hover:shadow-[var(--shadow-card-hover)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Link to={`/product/${product.slug}`} className="relative block overflow-hidden">
        <ProductVisualFrame
          imageSrc={product.image}
          imageAlt={`${product.name} ${product.packSize}`}
          packSize={product.packSize}
          title={product.name}
          fit="contain"
          aspectRatio={aspectRatio}
        />

        {product.packSize && (
          <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-[var(--radius-full)] bg-[var(--color-primary)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--color-text-inverse)] shadow-[var(--shadow-xs)]">
            {product.packSize}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {product.category && (
          <span className="text-[11px] font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
            {product.category}
          </span>
        )}

        <h3 className="mt-1.5 font-[var(--font-display)] text-xl sm:text-2xl font-semibold leading-[var(--leading-snug)] text-[var(--color-text-primary)]">
          <Link
            to={`/product/${product.slug}`}
            className="transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary)]"
          >
            {product.name}
          </Link>
        </h3>

        {product.summary && (
          <p className="mt-2 line-clamp-3 text-sm leading-[var(--leading-normal)] text-[var(--color-text-secondary)]">
            {product.summary}
          </p>
        )}

        <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[var(--color-border)] pt-3.5">
          <span className="text-xs font-medium text-[var(--color-text-muted)]">
            Pack Size: {product.packSize}
          </span>
          <span className="font-[var(--font-display)] text-base font-semibold text-[var(--color-primary)]">
            {formattedPrice || 'Price on Request'}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <PrimaryButton
            size="sm"
            fullWidth
            leftIcon={<ShoppingBag className="h-3.5 w-3.5" />}
            onClick={() => onAddToCart?.(product)}
          >
            Add to Cart
          </PrimaryButton>
          <SecondaryButton
            variant="outline"
            size="sm"
            fullWidth
            to={`/product/${product.slug}`}
          >
            View Details
          </SecondaryButton>
        </div>
      </div>
    </article>
  );
}
