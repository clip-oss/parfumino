export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  gender: 'masculin' | 'feminin' | 'unisex';
  price: number; // Always 279 MDL
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Promotion {
  type: '3+1' | '4+2' | null;
  discount: number;
  message: string;
}

export interface Order {
  id: string;
  customerName: string;
  address: string;
  phone: string;
  items: CartItem[];
  promotion: Promotion;
  originalTotal: number;
  discount: number;
  finalTotal: number;
  orderDate: string;
}
