import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl } from '@/utils/formatters';

export default function WhatsAppButton({
  phoneNumber = siteConfig.contact.whatsappNumber,
  message = 'Hello T TONIC team, I would like to enquire about T Tonic Chai Masala (100g).',
  href,
  label = 'Chat on WhatsApp',
  variant = 'inline',
  className = '',
  onClick,
  ...props
}) {
  const resolvedHref = href || buildWhatsAppUrl(phoneNumber, message);
  const isFloating = variant === 'floating';

  const baseClasses = [
    'inline-flex items-center justify-center gap-2.5 font-semibold',
    'rounded-[var(--radius-full)]',
    'bg-[var(--color-primary)] text-[var(--color-surface)]',
    'border border-[var(--color-secondary)]',
    'transition-all duration-[var(--duration-base)] ease-[var(--ease-elegant)]',
    'hover:bg-[var(--color-primary-dark)] hover:shadow-[var(--shadow-gold-glow)] hover:-translate-y-0.5',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-cream)]',
    'cursor-pointer select-none',
    isFloating
      ? 'fixed bottom-5 right-5 z-40 px-3.5 py-3 sm:px-5 sm:py-3 text-sm shadow-[var(--shadow-lg)]'
      : 'px-5 py-2.5 text-sm shadow-[var(--shadow-sm)]',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-secondary)]/20 text-[var(--color-secondary-light)]">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className={isFloating ? 'hidden sm:inline' : 'inline'}>{label}</span>
    </>
  );

  if (resolvedHref) {
    return (
      <a
        href={resolvedHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={baseClasses}
        {...props}
      >
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className={baseClasses}
        {...props}
      >
        {content}
      </button>
    );
  }

  return (
    <Link to="/contact#whatsapp" aria-label={label} className={baseClasses} {...props}>
      {content}
    </Link>
  );
}
