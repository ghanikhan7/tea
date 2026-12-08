import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { PrimaryButton, WhatsAppButton } from '@/components/common';
import BrandLogo from './BrandLogo';

export default function MobileNav({ isOpen, onClose, items = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { itemCount, openDrawer } = useCart();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    onClose();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--color-text-primary)]/50 backdrop-blur-[2px]"
          />

          <Motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xs flex-col border-l border-[var(--color-border)] bg-[var(--color-bg-cream)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4">
              <BrandLogo showTagline={false} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="rounded-[var(--radius-sm)] border border-[var(--color-border)] p-2 text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-[var(--color-border)] px-5 py-3.5 bg-[var(--color-surface)]/70">
              <form onSubmit={handleSearch} className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search Chai Masala..."
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] py-2 pl-9 pr-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </form>
            </div>

            <nav aria-label="Mobile menu" className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col divide-y divide-[var(--color-border)]">
                {items.map((item) => (
                  <li key={item.label}>
                    <NavLink
                      to={item.to || '/'}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3.5 text-sm font-semibold uppercase tracking-[var(--tracking-wide)] transition-colors duration-[var(--duration-fast)] ${
                          isActive
                            ? 'text-[var(--color-primary)]'
                            : 'text-[var(--color-text-primary)] hover:text-[var(--color-primary)]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-secondary)]" aria-hidden="true" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <PrimaryButton
                fullWidth
                size="sm"
                leftIcon={<ShoppingBag className="h-4 w-4" />}
                onClick={() => {
                  onClose();
                  openDrawer();
                }}
              >
                View Cart ({itemCount})
              </PrimaryButton>
              <WhatsAppButton variant="inline" className="w-full" />
            </div>
          </Motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
