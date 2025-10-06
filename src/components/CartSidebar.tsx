'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { CustomerDetails } from '@/types';
import LoadingSpinner from './LoadingSpinner';
import AddressSelector from './AddressSelector';
import PhoneInput from './PhoneInput';

export default function CartSidebar() {
  const {
    cart,
    isCartOpen,
    removeFromCart,
    updateQuantity,
    getSubtotal,
    getTax,
    getTotal,
    checkout,
    toggleCart,
    setIsCartOpen
  } = useCart();

  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    phone: '',
    email: '',
    address: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
    orderNumber?: string;
  } | null>(null);

  const handleInputChange = (field: keyof CustomerDetails, value: string) => {
    setCustomerDetails(prev => ({ ...prev, [field]: value }));
  };

  const isFormValid = () => {
    const { phone, email, address } = customerDetails;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+7 \d{3} \d{3}-\d{2}-\d{2}$/;
    
    return (
      phone.trim() && 
      phoneRegex.test(phone) &&
      email.trim() && 
      emailRegex.test(email) &&
      address.trim() &&
      address.includes('г. Москва') &&
      address.includes('д.')
    );
  };

  const handleCheckout = async () => {
    if (cart.length === 0 || !isFormValid()) {
      setNotification({
        type: 'error',
        message: 'Пожалуйста, заполните все обязательные поля корректно'
      });
      return;
    }

    setIsLoading(true);
    
    try {
      const orderNumber = await checkout(customerDetails);
      if (orderNumber) {
        setNotification({
          type: 'success',
          message: 'Заказ успешно размещен!',
          orderNumber
        });
        setCustomerDetails({ phone: '', email: '', address: '' });
      }
    } catch (error) {
      setNotification({
        type: 'error',
        message: 'Не удалось обработать ваш заказ. Попробуйте еще раз.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOverlayClick = () => {
    if (isCartOpen) {
      toggleCart();
    }
  };

  // Clear notification after 5 seconds
  if (notification) {
    setTimeout(() => setNotification(null), 5000);
  }

  return (
    <>
      {/* Cart Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300 z-40 ${
          isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={handleOverlayClick}
      />

      {/* Cart Sidebar */}
      <div 
        className={`fixed inset-y-0 right-0 w-full md:w-[520px] lg:w-[580px] bg-warm-white shadow-2xl transition-transform duration-300 ease-out z-50 ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Cart Header */}
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-warm-beige bg-gradient-to-r from-soft-pink to-warm-beige flex-shrink-0">
            <div>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-gray-800">Ваша корзина</h3>
              <p className="text-sm text-gray-600">Просмотрите ваши вкусные выборы</p>
            </div>
            <button 
              onClick={toggleCart}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors duration-200 shadow-soft flex-shrink-0"
            >
              <i className="fas fa-times text-gray-600"></i>
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Cart Items */}
            <div className="p-4 md:p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-soft-pink rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-shopping-bag text-3xl text-gray-400"></i>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Ваша корзина пуста</h4>
                  <p className="text-gray-600">Добавьте вкусненькое, чтобы начать!</p>
                </div>
              ) : (
                <div className="space-y-3 md:space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item group">
                      <div className="flex items-start space-x-3 md:space-x-4">
                        <div className="relative flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={60}
                            height={60}
                            className="w-15 h-15 md:w-20 md:h-20 object-cover rounded-xl border-2 border-white shadow-soft"
                          />
                          <div className="absolute -top-2 -right-2 bg-rose-gold text-white text-xs font-bold rounded-full w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
                            {item.quantity}
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-semibold text-gray-800 text-base md:text-lg leading-tight mb-1">
                            {item.name}
                          </h4>
                          <p className="text-xs md:text-sm text-gray-600 mb-2 md:mb-3 line-clamp-2">
                            {item.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 md:space-x-3">
                              <button 
                                className="quantity-btn"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <i className="fas fa-minus"></i>
                              </button>
                              <span className="quantity-display">{item.quantity}</span>
                              <button 
                                className="quantity-btn"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <i className="fas fa-plus"></i>
                              </button>
                            </div>
                            
                            <button 
                              className="text-red-500 hover:text-red-700 p-1 md:p-2 hover:bg-red-50 rounded-lg transition-all duration-200"
                              onClick={() => removeFromCart(item.id)}
                              title="Удалить товар"
                            >
                              <i className="fas fa-trash text-sm"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mt-3 md:mt-4 pt-3 md:pt-4 border-t border-warm-beige">
                        <span className="text-xs md:text-sm font-medium text-gray-600">
                          {item.price.toFixed(2)} ₽ × {item.quantity}
                        </span>
                        <span className="text-base md:text-lg font-bold text-rose-gold">
                          {(item.price * item.quantity).toFixed(2)} ₽
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order Form - только если корзина не пустая */}
            {cart.length > 0 && (
              <div className="border-t border-warm-beige p-4 md:p-6 bg-gradient-to-r from-warm-white to-soft-pink">
                {/* Price Summary */}
                <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                  <div className="flex justify-between items-center text-base md:text-lg">
                    <span className="font-semibold text-gray-800">Промежуточный итог:</span>
                    <span className="font-bold text-gray-800">{getSubtotal().toFixed(2)}₽</span>
                  </div>
                  <div className="flex justify-between items-center text-lg md:text-xl border-t border-warm-beige pt-2 md:pt-3">
                    <span className="font-bold text-gray-800">Итого:</span>
                    <span className="font-bold text-rose-gold text-xl md:text-2xl">{getTotal().toFixed(2)}₽</span>
                  </div>
                </div>

                {/* Form */}
                <div className="space-y-4">
                  <PhoneInput
                    value={customerDetails.phone}
                    onChange={(phone) => handleInputChange('phone', phone)}
                  />

                  <div>
                    <label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-1 block">
                      Электронная почта *
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={customerDetails.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-3 md:px-4 py-2 rounded-lg border border-warm-beige focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-all duration-200"
                      placeholder="Введите адрес электронной почты"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1 block">
                      Адрес доставки в Москве *
                    </label>
                    <AddressSelector
                      value={customerDetails.address}
                      onChange={(address) => handleInputChange('address', address)}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Fixed Checkout Button */}
          {cart.length > 0 && (
            <div className="border-t border-warm-beige p-4 md:p-6 bg-warm-white flex-shrink-0">
              <button 
                onClick={handleCheckout}
                disabled={!isFormValid() || isLoading}
                className="w-full bg-gradient-to-r from-rose-gold to-dusty-rose text-white py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:shadow-hover transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <i className="fas fa-credit-card mr-2"></i>
                Оформить заказ
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Notifications */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <i className={`fas ${notification.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'} text-xl`}></i>
            </div>
            <div>
              <p className="font-semibold">{notification.message}</p>
              {notification.orderNumber && (
                <p className="text-sm opacity-90">Заказ #{notification.orderNumber}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <LoadingSpinner isVisible={isLoading} />
    </>
  );
}
