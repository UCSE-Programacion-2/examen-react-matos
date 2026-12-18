import { createContext, useContext } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const value = {
    cart: [],
    totalItems: 0,
    subtotal: 0,
    descuento: 0,
    total: 0,
    comboActivo: false,
    addToCart: () => {},
    updateQty: () => {},
    removeItem: () => {},
    clearCart: () => {},
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe usarse dentro de un <CartProvider>');
  }
  return ctx;
}
