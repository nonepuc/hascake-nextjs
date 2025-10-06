export default function FeaturesSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-soft-pink to-warm-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200 shadow-soft">
              <i className="fas fa-leaf text-2xl text-rose-gold"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Свежие ингредиенты</h3>
            <p className="text-gray-600">
              В наших рецептах используются только лучшие ингредиенты местного производства.
            </p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200 shadow-soft">
              <i className="fas fa-heart text-2xl text-rose-gold"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Сделано с любовью</h3>
            <p className="text-gray-600">
              Каждый торт изготавливается вручную с заботой и вниманием к деталям.
            </p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200 shadow-soft">
              <i className="fas fa-shipping-fast text-2xl text-rose-gold"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Быстрая доставка</h3>
            <p className="text-gray-600">
              Свежие торты с доставкой на дом в течение нескольких часов
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
