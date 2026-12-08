import { siteConfig } from '@/data/siteConfig';

const ASPECT_CLASSES = {
  '4/5': 'aspect-[4/5]',
  '1/1': 'aspect-square',
  '16/10': 'aspect-[16/10]',
};

/**
 * Displays the real T TONIC packaging image when supplied in src/assets/images/.
 * Uses object-contain on studio product shots so the entire pouch remains unclipped.
 */
export default function ProductVisualFrame({
  imageSrc,
  imageAlt = 'T Tonic Chai Masala 100g',
  packSize = '100g',
  title = 'T Tonic Chai Masala',
  aspectRatio = '4/5',
  fit = 'contain',
  compact = false,
  className = '',
}) {
  const aspectClass = ASPECT_CLASSES[aspectRatio] || ASPECT_CLASSES['4/5'];

  if (imageSrc) {
    const isCover = fit === 'cover';
    return (
      <div
        className={`relative w-full max-w-full overflow-hidden ${
          isCover ? 'bg-[var(--color-bg-cream-alt)]' : 'bg-[#EFEFEF]'
        } ${aspectClass} ${className}`.trim()}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className={`h-full w-full transition-transform duration-[var(--duration-slow)] ease-[var(--ease-elegant)] group-hover:scale-[1.03] ${
            isCover
              ? 'object-cover object-center'
              : compact
                ? 'object-contain p-1.5'
                : 'object-contain p-3 sm:p-5'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full max-w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[var(--color-bg-cream-alt)] via-[var(--color-bg-cream)] to-[var(--color-bg-cream-alt)] ${aspectClass} ${className}`.trim()}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[var(--radius-md)] border border-[var(--color-secondary)]/35"
      />
      <div
        className={`relative flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-secondary)] bg-[var(--color-primary-dark)] text-center text-[var(--color-text-inverse)] shadow-[var(--shadow-lg)] ${
          compact ? 'w-[72%] px-3 py-4' : 'w-[64%] max-w-[240px] px-5 py-7 sm:py-8'
        }`}
      >
        <span className="font-[var(--font-display)] font-bold tracking-[0.08em]">
          {siteConfig.brand.name}
        </span>
        <span className="mt-1 text-xs italic text-[var(--color-secondary-light)]">
          {title} ({packSize})
        </span>
      </div>
    </div>
  );
}
