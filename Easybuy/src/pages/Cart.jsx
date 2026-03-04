import Layout from '../components/Layout';
import CartItem from '../components/CartItem';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, cartTotal } = useStore();

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <Link to="/products" className="bg-blue-600 text-white px-6 py-2 rounded-lg">Start Shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {cart.map(item => <CartItem key={item.id} item={item} />)}
          </div>

          <div className="bg-white p-6 rounded-2xl border h-fit shadow-sm">
            <h3 className="text-xl font-bold mb-4">Summary</h3>
            <div className="flex justify-between text-xl font-bold border-t pt-4 mt-4">
              <span>Total:</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="block text-center mt-6 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Cart;