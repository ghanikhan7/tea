import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { MAIN_NAV_ITEMS, MOBILE_EXTRA_NAV_ITEMS } from '@/data/navigation';
import { siteConfig } from '@/data/siteConfig';
import { useCart } from '@/hooks/useCart';
import { AnnouncementBar, Container } from '@/components/common';
import BrandLogo from './BrandLogo';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';
import SearchOverlay from './SearchOverlay';

export default function Header({ className = '' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount, openDrawer } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mobileItems = [...MAIN_NAV_ITEMS, ...MOBILE_EXTRA_NAV_ITEMS];

  return (
    <>
      <AnnouncementBar
        message={`${siteConfig.brand.name} — ${siteConfig.brand.tagline} · ${siteConfig.brand.location}`}
        actionLabel="Distributor & Bulk Enquiries"
        to="/distributors"
      />

      <header
        className={[
          'sticky top-0 z-40 border-b transition-all duration-[var(--duration-base)]',
          scrolled
            ? 'bg-[var(--color-surface)]/95 backdrop-blur-md border-[var(--color-border-strong)] shadow-[var(--shadow-sm)]'
            : 'bg-[var(--color-surface)] border-[var(--color-border)]',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <Container size="2xl">
          <div className="flex h-18 items-center justify-between gap-4 sm:gap-6">
            <BrandLogo />

            <DesktopNav items={MAIN_NAV_ITEMS} />

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search products"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] text-[var(--color-text-primary)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] cursor-pointer"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Open shopping cart with ${itemCount} items`}
                className="relative inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] px-3 text-[var(--color-text-primary)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[var(--tracking-wide)]">
                  Cart
                </span>
                <span className="inline-flex min-w-5 h-5 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-primary)] px-1.5 text-[11px] font-bold text-[var(--color-surface)]">
                  {itemCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-bg-cream)] text-[var(--color-primary)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={mobileItems}
      />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
