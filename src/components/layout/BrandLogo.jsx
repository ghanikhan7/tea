import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/siteConfig';

export default function BrandLogo({ variant = 'dark', showTagline = true, className = '' }) {
  const isLight = variant === 'light';

  if (siteConfig.brand.logoSrc) {
    return (
      <Link
        to="/"
        className={`inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] rounded-[var(--radius-sm)] ${className}`.trim()}
      >
        <img
          src={siteConfig.brand.logoSrc}
          alt={`${siteConfig.brand.name} — ${siteConfig.brand.tagline}`}
          className="h-10 sm:h-11 w-auto object-contain"
        />
      </Link>
    );
  }

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] rounded-[var(--radius-sm)] ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border ${
          isLight
            ? 'border-[var(--color-secondary)] bg-[var(--color-primary)] text-[var(--color-secondary-light)]'
            : 'border-[var(--color-secondary)] bg-[var(--color-primary)] text-[var(--color-secondary-light)]'
        } shadow-[var(--shadow-xs)] transition-transform duration-[var(--duration-base)] group-hover:scale-[1.03]`}
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <rect
            x="2"
            y="2"
            width="28"
            height="28"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <path
            d="M8 10.5H24M16 10.5V22.5M12 22.5H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="6.5" r="1.3" fill="currentColor" />
        </svg>
      </span>

      <span className="flex flex-col">
        <span
          className={`font-[var(--font-display)] text-xl sm:text-2xl font-bold leading-none tracking-[0.06em] transition-colors duration-[var(--duration-fast)] ${
            isLight
              ? 'text-[var(--color-text-inverse)] group-hover:text-[var(--color-secondary-light)]'
              : 'text-[var(--color-primary)] group-hover:text-[var(--color-primary-dark)]'
          }`}
        >
          {siteConfig.brand.name}
        </span>
        {showTagline && (
          <span
            className={`mt-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[var(--tracking-eyebrow)] ${
              isLight ? 'text-[var(--color-secondary-light)]' : 'text-[var(--color-secondary-dark)]'
            }`}
          >
            <span className="inline-block h-px w-3 bg-[var(--color-secondary)]" aria-hidden="true" />
            <span>{siteConfig.brand.tagline}</span>
          </span>
        )}
      </span>
    </Link>
  );
}
