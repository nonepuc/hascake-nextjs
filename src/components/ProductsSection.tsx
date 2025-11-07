'use client';

import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import CustomCakeCard from './CustomCakeCard';
import { Product } from '@/types';

export default function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        setProducts(data);
      } catch (error: any) {
        console.error('Ошибка загрузки:', error);
        setError(`Не удалось загрузить продукты: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section id="products" className="py-20 bg-warm-white">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-gold mx-auto mb-4"></div>
          <p className="text-lg">Загружаем вкусности...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="products" className="py-20 bg-warm-white">
        <div className="text-center py-12">
          <p className="text-xl text-red-600">{error}</p>
          <p className="text-gray-600 mt-4">Попробуйте перезагрузить страницу</p>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-800 mb-4">
            Наша фирменная коллекция
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Каждый торт — это шедевр, созданный с любовью и из лучших ингредиентов.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-gold to-dusty-rose mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {/* Специальная карточка для кастомного торта */}
          <CustomCakeCard />
          
          {/* Остальной каталог из MongoDB */}
          {products.map((product) => (
            <ProductCard key={product.id || product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
