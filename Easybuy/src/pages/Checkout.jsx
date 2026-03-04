import Layout from '../components/Layout';
import { useStore } from '../context/StoreContext';
import { useState } from 'react';

const Checkout = () => {
  const { cartTotal } = useStore();
  const [placed, setPlaced] = useState(false);

  if (placed) return (
    <Layout>
      <div className="max-w-md mx-auto text-center py-20 bg-white rounded-3xl shadow-sm border p-8">
        <h2 className="text-3xl font-black text-green-600 mb-4">Order Placed!</h2>
        <p className="text-gray-600 mb-8 text-lg">Thank you for your purchase. We've sent a confirmation email to you.</p>
        <button onClick={() => window.location.href = '/'} className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold">
          Return Home
        </button>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-black mb-8">Checkout</h1>
        <form onSubmit={(e) => { e.preventDefault(); setPlaced(true); }} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex flex-col gap-2">
              <label className="font-bold text-gray-700">First Name</label>
              <input required type="text" className="bg-gray-50 border p-3 rounded-xl outline-indigo-600" placeholder="John" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-bold text-gray-700">Last Name</label>
              <input required type="text" className="bg-gray-50 border p-3 rounded-xl outline-indigo-600" placeholder="Doe" />
            </div>
          </div>
          <div className="flex flex-col gap-2 mb-6">
            <label className="font-bold text-gray-700">Shipping Address</label>
            <input required type="text" className="bg-gray-50 border p-3 rounded-xl outline-indigo-600" placeholder="123 Street, City" />
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl mb-8 flex justify-between items-center">
            <span className="text-lg font-bold">Amount to Pay:</span>
            <span className="text-2xl font-black text-indigo-600">${cartTotal.toFixed(2)}</span>
          </div>
          <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-shadow">
            Pay & Confirm Order
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default Checkout;