'use client';

import Image from 'next/image';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card group cursor-pointer h-full flex flex-col">
      <div className="product-image relative overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={400}
          className="w-full h-64 object-cover transition-transform duration-500"
          loading="lazy"
        />
        {product.featured && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-rose-gold to-dusty-rose text-white px-3 py-1 rounded-full text-sm font-semibold">
            <i className="fas fa-star mr-1"></i>Новинка
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="space-y-2 flex-grow">
          <h3 className="text-xl font-serif font-bold text-gray-800 group-hover:text-rose-gold transition-colors duration-200">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between pt-4 mt-auto">
          <div className="price-badge">
            от {product.price}₽
          </div>
          <button 
            className="add-to-cart-btn group/btn"
            onClick={handleAddToCart}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
