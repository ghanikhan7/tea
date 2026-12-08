import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import Container from './Container';

export default function AnnouncementBar({
  message = 'T TONIC — Chai ka Asli Tonic!',
  actionLabel,
  to,
  href,
  dismissible = false,
  onDismiss,
  className = '',
}) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    if (onDismiss) {
      onDismiss();
    }
  };

  return (
    <div
      role="region"
      aria-label="Announcement"
      className={`relative bg-[var(--color-primary-dark)] text-[var(--color-text-inverse)] border-b border-[var(--color-secondary)]/35 ${className}`.trim()}
    >
      <Container size="2xl">
        <div className="relative flex items-center justify-center py-2 px-8 text-center">
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium tracking-[var(--tracking-wide)]">
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[var(--color-secondary)]" aria-hidden="true" />
            <span>{message}</span>
            {actionLabel && to && (
              <Link
                to={to}
                className="inline-flex items-center gap-1 font-semibold text-[var(--color-secondary-light)] underline-offset-4 hover:underline"
              >
                <span>{actionLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
            {actionLabel && !to && href && (
              <a
                href={href}
                className="inline-flex items-center gap-1 font-semibold text-[var(--color-secondary-light)] underline-offset-4 hover:underline"
              >
                <span>{actionLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </p>

          {dismissible && (
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss announcement"
              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-[var(--radius-sm)] p-1 text-[var(--color-text-inverse)]/75 transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-surface)]/10 hover:text-[var(--color-text-inverse)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </Container>
    </div>
  );
}
