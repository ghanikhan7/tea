import { Suspense, lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import { MainLayout } from '@/components/layout';
import HomePage from '@/pages/HomePage';

const ShopPage = lazy(() => import('@/pages/ShopPage'));
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage'));
const OurStoryPage = lazy(() => import('@/pages/OurStoryPage'));
const DistributorsPage = lazy(() => import('@/pages/DistributorsPage'));
const BulkOrdersPage = lazy(() => import('@/pages/BulkOrdersPage'));
const CartPage = lazy(() => import('@/pages/CartPage'));
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const PolicyPage = lazy(() => import('@/pages/PolicyPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[45vh] items-center justify-center bg-[var(--color-bg-cream)]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-border-strong)] border-t-[var(--color-primary)]" />
    </div>
  );
}

function withSuspense(Component) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'shop', element: withSuspense(ShopPage) },
      { path: 'product/:slug', element: withSuspense(ProductDetailPage) },
      { path: 'our-story', element: withSuspense(OurStoryPage) },
      { path: 'distributors', element: withSuspense(DistributorsPage) },
      { path: 'bulk-orders', element: withSuspense(BulkOrdersPage) },
      { path: 'cart', element: withSuspense(CartPage) },
      { path: 'checkout', element: withSuspense(CheckoutPage) },
      { path: 'contact', element: withSuspense(ContactPage) },
      { path: 'policies/:type', element: withSuspense(PolicyPage) },
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
]);

export default function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}
