export default function Footer() {
  return (
    <footer className="bg-rose-gold text-white py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} HasCake. Все права защищены.</p>
      </div>
    </footer>
  );
}
