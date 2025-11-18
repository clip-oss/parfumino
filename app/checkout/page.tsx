'use client';

import { useCart } from '@/lib/CartContext';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart, getPromotion, getCartTotal, clearCart } = useCart();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
  });

  const promotion = getPromotion();
  const totals = getCartTotal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName: formData.name,
          address: formData.address,
          phone: formData.phone,
          items: cart,
          promotion,
          originalTotal: totals.original,
          discount: totals.discount,
          finalTotal: totals.final,
        }),
      });

      if (response.ok) {
        clearCart();
        router.push('/confirmation');
      } else {
        alert('A apărut o eroare. Te rugăm să încerci din nou.');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('A apărut o eroare. Te rugăm să încerci din nou.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Coșul tău este gol</h1>
          <p className="text-gray-600 mb-8">
            Adaugă produse în coș pentru a continua comanda.
          </p>
          <a
            href="/"
            className="inline-block bg-gold-500 text-white px-6 py-3 rounded-lg hover:bg-gold-600 transition-colors"
          >
            Înapoi la magazine
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Finalizează comanda
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Order Form */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Datele tale</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nume complet *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  placeholder="Ion Popescu"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Adresă completă *
                </label>
                <textarea
                  required
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  placeholder="Strada, număr, oraș, cod poștal"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Număr de telefon *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  placeholder="+373 12 345 678"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold-500 text-white py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Se trimite...' : 'Trimite comanda'}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Sumar comandă</h2>

            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between items-center pb-4 border-b"
                >
                  <div>
                    <p className="font-semibold">{item.product.name}</p>
                    <p className="text-sm text-gray-600">
                      {item.product.brand}
                    </p>
                    <p className="text-sm text-gray-600">
                      Cantitate: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold">
                    {item.quantity * item.product.price} MDL
                  </p>
                </div>
              ))}
            </div>

            {promotion.type && (
              <div className="bg-green-100 border border-green-400 rounded-lg p-4 mb-4">
                <p className="font-semibold text-green-800">
                  {promotion.message}
                </p>
              </div>
            )}

            <div className="space-y-2 border-t pt-4">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span>{totals.original} MDL</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Reducere {promotion.type}:</span>
                  <span>-{totals.discount} MDL</span>
                </div>
              )}
              <div className="flex justify-between text-2xl font-bold text-gray-900 pt-2 border-t">
                <span>Total:</span>
                <span>{totals.final} MDL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
