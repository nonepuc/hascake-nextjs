// src/types/index.ts - ИСПРАВЛЕННЫЕ ТИПЫ
export interface Product {
  _id: number;
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
  custom?: boolean;
  customPhoto?: string;
  customDescription?: string; 
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CustomerDetails {
  phone: string;
  email: string;
  address: string;
}

export interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
  custom?: boolean;
  customDescription?: string;
  customPhoto?: string;
}

export interface OrderData {
  items: OrderItem[];
  customer: CustomerDetails;
  subtotal: number;
  tax: number;
  total: number;
  timestamp: string;
  orderNumber: string;
}
export interface OrderFromDB {
  _id: string;
  items: OrderItem[];
  customer: CustomerDetails;
  subtotal: number;
  tax: number;
  total: number;
  timestamp: string;
  orderNumber: string;
}
