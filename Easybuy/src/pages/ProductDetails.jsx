import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useStore } from '../context/StoreContext';

const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart } = useStore();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <Layout><p>Product not found</p></Layout>;

  return (
    <Layout>
      <div className="flex flex-col md:flex-row gap-10">
        <img src={product.image} className="w-full md:w-1/2 rounded-2xl" alt={product.name} />
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl text-indigo-600 font-bold mb-6">${product.price}</p>
          <p className="text-gray-600 mb-8">{product.description}</p>
          
          {/* CHECK THIS LINE: Must be () => addToCart(product) */}
          <button 
            onClick={() => addToCart(product)}
            className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-indigo-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetails;