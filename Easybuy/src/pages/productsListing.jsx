import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

const ProductsListing = () => {
  const { products } = useStore();

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Our Collection</h1>
        <p className="text-gray-500">Premium gadgets selected for you.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Layout>
  );
};

export default ProductsListing;