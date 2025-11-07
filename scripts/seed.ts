import mongoose from 'mongoose';
import Product from '../src/models/Product';

const MONGO_URI = 'mongodb://localhost:27017/hasCake';

const products = [
  {
    id: 1,
    name: "Гранатовое искушение",
    description: "Богатые слои бельгийского шоколада с соленой карамелью и украшением из сусального золота (1.5 кг)",
    price: 3000,
    image: "/palace.jpg",
    category: "chocolate",
    featured: true
  },
  {
    id: 2,
    name: "Strawberry Cloud",
    description: "Light vanilla sponge with fresh strawberries and vanilla bean cream",
    price: 4000,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=400&fit=crop&crop=center",
    category: "fruit",
    featured: true
  },
  {
    id: 3,
    name: "Lemon Garden",
    description: "Zesty lemon cake with limoncello glaze and candied lemon zest",
    price: 2500,
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&h=400&fit=crop&crop=center",
    category: "citrus"
  },
  {
    id: 4,
    name: "Red Velvet Royale",
    description: "Classic red velvet with cream cheese frosting and white chocolate shavings",
    price: 1500,
    image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=600&h=400&fit=crop&crop=center",
    category: "classic",
    featured: true
  },
  {
    id: 5,
    name: "Caramel Dreams",
    description: "Salted caramel cake with butterscotch layers and caramelized sugar art",
    price: 4500,
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&h=400&fit=crop&crop=center",
    category: "caramel"
  },
  {
    id: 6,
    name: "Berry Medley",
    description: "Mixed berry compote with mascarpone cream and honey drizzle",
    price: 3000,
    image: "https://images.unsplash.com/photo-1488477304112-4944851de03d?w=600&h=400&fit=crop&crop=center",
    category: "fruit",
    featured: true
  },
  {
    id: 7,
    name: "Espresso Elegance",
    description: "Coffee-infused layers with tiramisu cream and cocoa dust",
    price: 2000,
    image: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?w=600&h=400&fit=crop&crop=center",
    category: "coffee"
  },
  {
    id: 8,
    name: "Vanilla Bean Bliss",
    description: "Madagascar vanilla bean cake with buttercream roses and pearl dust",
    price: 5000,
    image: "https://pshenichniy-kot.ru/wp-content/uploads/2020/09/17.jpg",
    category: "vanilla"
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    
    // Очистка и заполнение продуктами
    await Product.deleteMany({});
    await Product.insertMany(products);
    
    console.log('Products seeded successfully!');
  } catch (error) {
    console.error('Error seeding products:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedProducts();
