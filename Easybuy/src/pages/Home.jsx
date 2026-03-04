import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { ArrowRight, Truck, ShieldCheck, Zap, CreditCard } from 'lucide-react';

const Home = () => {
  const { products } = useStore();
  
  // Show only the first 4 products as "Featured"
  const featuredProducts = products.slice(0, 4);

  return (
    <Layout>
      {/* 1. HERO SLIDE SECTION */}
      <section className="relative rounded-3xl overflow-hidden mb-12 bg-linear-to-r from-blue-700 to-indigo-900 text-white">
        <div className="container mx-auto px-8 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <span className="inline-block px-4 py-1 rounded-full bg-blue-500/30 text-blue-100 text-sm font-bold mb-4">
              NEW SEASON ARRIVALS
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Upgrade Your <br /> 
              <span className="text-blue-400">Digital Life.</span>
            </h1>
            <p className="text-lg text-blue-100 mb-8 max-w-lg">
              Experience the next generation of premium electronics. High performance meets elegant design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/products" className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg">
                Shop Collection
              </Link>
              <Link to="/products" className="border-2 border-white/30 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition">
                View Deals
              </Link>
            </div>
          </div>
          
          <div className="md:w-1/2 relative">
             <img 
               src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800" 
               alt="Hero Headphones" 
               className="rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 w-full max-w-md mx-auto"
             />
          </div>
        </div>
      </section>

      {/* 2. TRUST BADGES */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {[
          { icon: <Truck />, title: "Free Shipping", desc: "On orders over $50" },
          { icon: <ShieldCheck />, title: "Secure Pay", desc: "100% protected" },
          { icon: <Zap />, title: "Fast Delivery", desc: "Express in 24h" },
          { icon: <CreditCard />, title: "Easy Returns", desc: "30-day window" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm text-center">
            <div className="text-blue-600 mb-3">{item.icon}</div>
            <h4 className="font-bold text-gray-800">{item.title}</h4>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* 3. CATEGORY CARDS */}
      <section className="mb-20">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Popular Categories</h2>
          <Link to="/products" className="text-blue-600 font-bold flex items-center gap-1 hover:underline">
            See all <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CategoryCard title="Audio & Music" img="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500" color="bg-orange-100" />
          <CategoryCard title="Wearables" img="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" color="bg-blue-100" />
          <CategoryCard title="Gaming Gadgets" img="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500" color="bg-purple-100" />
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-gray-900 mb-4">Trending Now</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Discover the products our customers are loving right now. High quality, best price.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. NEWSLETTER BANNER */}
      <section className="bg-gray-900 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Get 20% Off Your First Order</h2>
          <p className="text-gray-400 mb-8 text-lg">Subscribe to our newsletter and stay updated on new tech drops.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow bg-white/10 border border-white/20 p-4 rounded-xl outline-none focus:border-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition">
              Subscribe
            </button>
          </form>
        </div>
        {/* Decorative background circle */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
      </section>
    </Layout>
  );
};

// Sub-component for Category Cards
const CategoryCard = ({ title, img, color }) => (
  <div className={`${color} group relative rounded-2xl overflow-hidden h-64 cursor-pointer shadow-sm hover:shadow-lg transition`}>
    <img src={img} className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition duration-500" />
    <div className="absolute bottom-6 left-6">
      <h3 className="text-2xl font-black text-gray-900">{title}</h3>
      <Link to="/products" className="mt-2 inline-block text-sm font-bold text-gray-800 underline">Explore</Link>
    </div>
  </div>
);

export default Home;