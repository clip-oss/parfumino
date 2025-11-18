'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Promotion } from '@/types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getPromotion: () => Promotion;
  getCartTotal: () => { original: number; discount: number; final: number };
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('parfumino-cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('parfumino-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getPromotion = (): Promotion => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (totalItems >= 4) {
      // 4+2 offer: Buy 4, get 2 free (2 cheapest are free)
      return {
        type: '4+2',
        discount: 558, // 2 * 279 MDL
        message: 'Oferta 4+2: Cumpără 4 parfumuri și primești 2 gratuite!',
      };
    } else if (totalItems >= 3) {
      // 3+1 offer: Buy 3, get 1 free (cheapest is free) + Free delivery
      return {
        type: '3+1',
        discount: 279, // 1 * 279 MDL
        message: 'Oferta 3+1: Cumpără 3 parfumuri și primești unul gratuit + Livrare gratuită!',
      };
    }

    return {
      type: null,
      discount: 0,
      message: '',
    };
  };

  const getCartTotal = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const original = totalItems * 279;
    const promotion = getPromotion();
    const discount = promotion.discount;
    const final = original - discount;

    return { original, discount, final };
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getPromotion,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
