import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartContext } from './cartContextValue';

const STORAGE_KEY = 't_tonic_cart_v1';

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) {
      return undefined;
    }
    const timer = window.setTimeout(() => setToastMessage(''), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback((product, quantity = 1, options = {}) => {
    const safeQuantity = Math.max(1, Number(quantity) || 1);

    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + safeQuantity }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          packSize: product.packSize,
          price: product.price,
          image: product.image || null,
          quantity: safeQuantity,
        },
      ];
    });

    setToastMessage(`Added ${safeQuantity} × ${product.name} (${product.packSize}) to cart`);
    if (options.openDrawer !== false) {
      setIsDrawerOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    const nextQty = Number(quantity);
    if (Number.isNaN(nextQty) || nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: nextQty } : item))
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const hasUnpricedItems = useMemo(
    () => items.some((item) => typeof item.price !== 'number'),
    [items]
  );

  const subtotal = useMemo(() => {
    if (items.length === 0 || hasUnpricedItems) {
      return null;
    }
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items, hasUnpricedItems]);

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      hasUnpricedItems,
      isDrawerOpen,
      toastMessage,
      openDrawer,
      closeDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      hasUnpricedItems,
      isDrawerOpen,
      toastMessage,
      openDrawer,
      closeDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
