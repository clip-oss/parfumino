'use client';

import Link from 'next/link';
import { useCart } from '@/lib/CartContext';
import { useState } from 'react';
import Cart from './Cart';

export default function Header() {
  const { cart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl md:text-3xl font-bold text-gold-400">
                Parfumino
              </div>
              <div className="hidden md:block text-sm text-gray-400">
                Magazin de parfumuri
              </div>
            </Link>

            <nav className="flex items-center space-x-6">
              <Link
                href="/"
                className="hover:text-gold-400 transition-colors"
              >
                Acasă
              </Link>
              <Link
                href="/#products"
                className="hover:text-gold-400 transition-colors"
              >
                Produse
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative hover:text-gold-400 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
