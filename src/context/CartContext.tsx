'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product, CustomerDetails, OrderData } from '@/types';

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, newQuantity: number) => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getTax: () => number;
  getTotal: () => number;
  checkout: (customerDetails: CustomerDetails) => Promise<string | false>;
  toggleCart: () => void;
  clearCart: () => void;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('bakeryCart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('bakeryCart', JSON.stringify(cart));
      } catch (error) {
        console.error('Failed to save cart to localStorage:', error);
      }
    }
  }, [cart, isLoaded]);

  const addToCart = (product: Product) => {
    setCart(currentCart => {
      const existingItem = currentCart.find(item => item.id === product.id);
      
      if (existingItem) {
        // Для кастомных тортов не увеличиваем количество
        if (product.custom) {
          return currentCart; // Не добавляем дубликат кастомного торта
        }
        return currentCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...currentCart, { ...product, quantity: 1 }];
      }
    });
    
    // Show notification
    showNotification(`${product.name} добавлен в корзину!`, 'success');
  };

  const removeFromCart = (productId: number) => {
    setCart(currentCart => currentCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart(currentCart =>
      currentCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getTax = () => {
    return getSubtotal() * 0.08;
  };

  const getTotal = () => {
    return getSubtotal() + getTax();
  };

  const prepareOrderData = (customerDetails: CustomerDetails) => {
    const subtotal = getSubtotal();
    const tax = getTax();
    const total = getTotal();

    return {
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.price * item.quantity,
        custom: item.custom,
        customDescription: item.customDescription,
        customPhoto: item.customPhoto
      })),
      customer: customerDetails,
      subtotal,
      tax,
      total
    };
  };

  const checkout = async (customerDetails: CustomerDetails) => {
    if (cart.length === 0) return false;

    try {
      const orderData = prepareOrderData(customerDetails);

      // Сначала отправляем фото для кастомных тортов
      for (const item of orderData.items) {
        if (item.custom && item.customPhoto) {
          console.log('Отправляем фото для кастомного торта:', item.name);

          try {
            // Преобразуем base64 в Blob
            const response = await fetch(item.customPhoto);
            const blob = await response.blob();

            const formData = new FormData();
            formData.append('photo', blob);
            formData.append('caption', `📸 Кастомный торт "${item.name}": ${item.customDescription}`);

            const photoResponse = await fetch('/api/send-photo', {
              method: 'POST',
              body: formData,
            });

            if (!photoResponse.ok) {
              console.error('Ошибка отправки фото в Telegram для:', item.name);
              // Не прерываем процесс, фото - опциональное
            } else {
              console.log('Фото отправлено для:', item.name);
            }
          } catch (photoError) {
            console.error('Ошибка обработки фото:', photoError);
          }
        }
      }

      // Отправка заказа через API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to process order');
      }

      // Clear cart after successful checkout
      setCart([]);
      setIsCartOpen(false);

      return result.orderNumber;
    } catch (error) {
      console.error('Checkout error:', error);
      throw error;
    }
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const clearCart = () => {
    setCart([]);
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <div class="flex items-center space-x-3">
        <div class="flex-shrink-0">
          <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'} text-xl"></i>
        </div>
        <div>
          <p class="font-semibold">${message}</p>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
      notification.style.opacity = '1';
    }, 100);

    // Remove notification after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100px)';
      notification.style.opacity = '0';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  };

  const value: CartContextType = {
    cart,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalItems,
    getSubtotal,
    getTax,
    getTotal,
    checkout,
    toggleCart,
    clearCart,
    setIsCartOpen
  };

  return (
    <CartContext.Provider value={value}>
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
