import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import FeaturesSection from '@/components/FeaturesSection';
import CartSidebar from '@/components/CartSidebar';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <ProductsSection />
      <FeaturesSection />
      <CartSidebar />
      <Footer />
    </>
  );
}
