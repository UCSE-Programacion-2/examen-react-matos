import { createContext, useContext } from 'react';
import { useEffect, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const value = {
    cart,
    totalItems: 0,
    subtotal: 0,
    descuento: 0,
    total: 0,
    comboActivo: false,
    login: () => {},
    logout: () => {},
    addToCart: () => {},
    updateQty: () => {},
    removeItem: () => {},
    clearCart: () => {},
  };

  useEffect(() => {
    const cartData = localStorage.getItem("cart");
    if (cartData) {
      setCart(JSON.parse(cartData));
    }
  }, []);


  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
    localStorage.removeItem("rol");
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}


useEffect(() => {
  const logueado = localStorage.getItem("isLoggedIn") === "true";
  const guardado = JSON.parse(localStorage.getItem("user")); // texto → objeto
  if (logueado && guardado) setUser(guardado);
}, []);

const login = (userData) => {
  setUser(userData);
  localStorage.setItem("user", JSON.stringify(userData)); // objeto → texto
  localStorage.setItem("isLoggedIn", "true");
};

const logout = () => {
  setUser(null);
  localStorage.removeItem("user");
  localStorage.removeItem("isLoggedIn");
};



export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe usarse dentro de un <CartProvider>');
  }
  return ctx;
}


