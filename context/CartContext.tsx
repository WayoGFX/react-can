import React, { createContext, useState, useContext, ReactNode, useMemo, useCallback } from 'react';
import { CartItem, Product, ProductPrice } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, selectedPrice: ProductPrice, quantity: number) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  toggleCart: () => void;
  cartCount: number;
  totalPrice: number;
  notificationMessage: string;
  isCartAnimating: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [isCartAnimating, setIsCartAnimating] = useState(false);

  const addToCart = useCallback((product: Product, selectedPrice: ProductPrice, quantity: number) => {
    setCartItems(prevItems => {
      const itemId = `${product.id}-${selectedPrice.size}`;
      const existingItem = prevItems.find(item => item.id === itemId);

      if (existingItem) {
        return prevItems.map(item =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { 
            id: itemId, 
            name: product.name, 
            image: product.image,
            quantity, 
            selectedPrice 
        }];
      }
    });
    setNotificationMessage(`${quantity} x ${product.name} añadido al carrito`);
    setIsCartAnimating(true);
    setTimeout(() => {
        setNotificationMessage('');
    }, 3000);
    setTimeout(() => {
        setIsCartAnimating(false);
    }, 600); // Duración de la animación jiggle
  }, []);

  const updateQuantity = useCallback((itemId: string, newQuantity: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ).filter(item => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const toggleCart = useCallback(() => {
    setIsCartOpen(prev => !prev);
  }, []);

  const cartCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const totalPrice = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.selectedPrice.price * item.quantity, 0);
  }, [cartItems]);

  const value = useMemo(() => ({
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    isCartOpen,
    toggleCart,
    cartCount,
    totalPrice,
    notificationMessage,
    isCartAnimating,
  }), [cartItems, isCartOpen, addToCart, updateQuantity, removeFromCart, clearCart, toggleCart, cartCount, totalPrice, notificationMessage, isCartAnimating]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};