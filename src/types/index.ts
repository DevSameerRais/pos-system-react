export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image?: string;
  barcode?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  subtotal: number;
}

export interface Sale {
  id: string;
  items: CartItem[];
  total: number;
  tax: number;
  discount: number;
  finalTotal: number;
  paymentMethod: 'cash' | 'card' | 'upi';
  customerName?: string;
  customerPhone?: string;
  timestamp: Date;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
}

