import { products } from '@/data/products';
import ProductCard from './ProductCard';

export default function ProductsSection() {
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
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
