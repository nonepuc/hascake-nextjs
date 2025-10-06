export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CustomerDetails {
  phone: string;
  email: string;
  address: string;
}

export interface OrderData {
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    subtotal: number;
  }>;
  customer: CustomerDetails;
  subtotal: number;
  tax: number;
  total: number;
  timestamp: string;
  orderNumber: string;
}
