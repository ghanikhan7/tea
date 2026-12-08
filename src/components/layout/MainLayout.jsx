import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { WhatsAppButton } from '@/components/common';
import CartDrawer from './CartDrawer';
import Footer from './Footer';
import Header from './Header';

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  const { toastMessage } = useCart();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-cream)] text-[var(--color-text-primary)]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppButton variant="floating" />

      <AnimatePresence>
        {toastMessage && (
          <Motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 right-5 z-50 flex items-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--color-secondary)] bg-[var(--color-primary-dark)] px-4 py-3 text-xs sm:text-sm font-medium text-[var(--color-text-inverse)] shadow-[var(--shadow-lg)]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-secondary-light)]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
