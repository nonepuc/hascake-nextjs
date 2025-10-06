'use client';

import { useCart } from '@/context/CartContext';

export default function Navigation() {
  const { toggleCart, getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-warm-white/95 backdrop-blur-sm border-b border-warm-beige/50 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-rose-gold to-dusty-rose rounded-full flex items-center justify-center">
              <i className="fas fa-birthday-cake text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-gray-800">HasCake</h1>
              <p className="text-sm text-gray-500 -mt-1">всегда вкусно</p>
            </div>
          </div>
          
          <a 
            href="tel:89661522002"
            className="phonetext text-rose-gold hover:text-dusty-rose transition-colors duration-200 flex items-center font-medium"
          >
            <i className="fas fa-phone-alt mr-2"></i>
            8 966 152 20 02
          </a>

          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex space-x-8">
              <a 
                href="#home"
                onClick={(e) => handleSmoothScroll(e, '#home')}
                className="text-gray-700 hover:text-rose-gold transition-colors duration-200 font-medium"
              >
                Главная
              </a>
              <a 
                href="#products"
                onClick={(e) => handleSmoothScroll(e, '#products')}
                className="text-gray-700 hover:text-rose-gold transition-colors duration-200 font-medium"
              >
                Торты
              </a>
              <a 
                href="#"
                className="text-gray-700 hover:text-rose-gold transition-colors duration-200 font-medium"
              >
                О нас
              </a>
              <a 
                href="#"
                className="text-gray-700 hover:text-rose-gold transition-colors duration-200 font-medium"
              >
                Контакты
              </a>
            </nav>

            <button onClick={toggleCart} className="relative group">
              <div className="w-12 h-12 bg-soft-pink group-hover:bg-rose-gold rounded-full flex items-center justify-center transition-all duration-200 transform group-hover:scale-105">
                <i className="fas fa-shopping-bag text-gray-700 group-hover:text-white transition-colors duration-200"></i>
              </div>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-gold text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center opacity-100 scale-100 transition-all duration-300">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
