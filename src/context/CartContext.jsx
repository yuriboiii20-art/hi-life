import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'hilife_cart_v1';
const GUEST_SESSION_KEY = 'hilife_guest_session_v1';
const MAX_ITEM_QTY = 50;

function sanitizeCartItems(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item) => item && typeof item === 'object' && (item.coverId || item.id || item.name))
    .map((item) => {
      const qty = Math.min(MAX_ITEM_QTY, Math.max(1, parseInt(item.quantity, 10) || 1));
      const price = Math.max(0, Number(item.calculatedPrice || item.basePrice) || 0);
      return {
        ...item,
        quantity: qty,
        calculatedPrice: price
      };
    });
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? sanitizeCartItems(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentlyAddedItem, setRecentlyAddedItem] = useState(null);
  const addedTimerRef = useRef(null);
  const [guestSessionId] = useState(() => {
    try {
      let session = localStorage.getItem(GUEST_SESSION_KEY);
      if (!session) {
        session = `guest_${Math.random().toString(36).substring(2, 11)}_${Date.now()}`;
        localStorage.setItem(GUEST_SESSION_KEY, session);
      }
      return session;
    } catch {
      return `guest_${Date.now()}`;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to sync cart to localStorage:', e);
    }
  }, [cart]);

  const addToCart = (item) => {
    if (!item || typeof item !== 'object') return;
    const addQty = Math.min(MAX_ITEM_QTY, Math.max(1, parseInt(item.quantity, 10) || 1));
    const safePrice = Math.max(0, Number(item.calculatedPrice || item.basePrice) || 0);

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (i) =>
          i.coverId === item.coverId &&
          i.brandId === item.brandId &&
          i.modelId === item.modelId &&
          i.size === item.size &&
          i.year === item.year
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(MAX_ITEM_QTY, (updated[existingIndex].quantity || 1) + addQty)
        };
        return updated;
      }

      return [...prevCart, { ...item, calculatedPrice: safePrice, quantity: addQty }];
    });
    const label = item.brand && item.model ? `${item.brand} ${item.model}` : item.name || 'Car Cover';
    setRecentlyAddedItem({ label, timestamp: Date.now() });
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setRecentlyAddedItem(null), 950);
    setTimeout(() => setIsCartOpen(true), 550);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const updateQuantity = (index, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      if (!updated[index]) return prev;
      const newQty = (updated[index].quantity || 1) + delta;
      if (newQty <= 0) {
        return prev.filter((_, idx) => idx !== index);
      }
      updated[index] = {
        ...updated[index],
        quantity: Math.min(MAX_ITEM_QTY, newQty)
      };
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch (e) {
      console.error('Failed to clear cart in localStorage:', e);
    }
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const subtotal = cart.reduce((sum, item) => {
    const price = Math.max(0, Number(item.calculatedPrice || item.basePrice) || 0);
    return sum + price * (item.quantity || 1);
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        recentlyAddedItem,
        guestSessionId
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
