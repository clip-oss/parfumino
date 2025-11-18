import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/lib/CartContext';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Parfumino - Magazin de Parfumuri în Moldova',
  description: 'Parfumuri originale la cele mai bune prețuri în Moldova. Oferte speciale 3+1 și 4+2!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body className="antialiased">
        <CartProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <footer className="bg-gray-900 text-white py-8 mt-16">
            <div className="container mx-auto px-4 text-center">
              <p>&copy; 2025 Parfumino. Toate drepturile rezervate.</p>
              <p className="mt-2 text-gray-400">Magazin de parfumuri în Moldova</p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
