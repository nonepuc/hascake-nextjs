'use client';

export default function Hero() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#products');
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-warm-beige to-soft-pink"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-rose-gold rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-dusty-rose rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-soft-pink rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-gray-800 mb-6 leading-tight">
          Изготовлено вручную{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-gold to-dusty-rose">
            с любовью
          </span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-600 mb-8 font-light leading-relaxed max-w-2xl mx-auto">
          Откройте для себя нашу изысканную коллекцию тортов ручной работы, которые ежедневно готовятся из лучших ингредиентов.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#products"
            onClick={handleSmoothScroll}
            className="group bg-gradient-to-r from-rose-gold to-dusty-rose text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-hover transition-all duration-300 transform hover:scale-105"
          >
            Познакомьтесь с нашими тортами
            <i className="fas fa-arrow-down ml-2 group-hover:translate-y-1 transition-transform duration-200"></i>
          </a>
          <a 
            href="#"
            className="text-gray-700 font-semibold text-lg hover:text-rose-gold transition-colors duration-200 flex items-center"
          >
            <i className="fas fa-play-circle mr-2"></i>
            Посмотрите нашу историю
          </a>
        </div>
      </div>
    </section>
  );
}
