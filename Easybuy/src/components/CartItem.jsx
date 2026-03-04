import { Trash2, Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useStore();

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 mb-4">
      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
      
      <div className="flex-grow">
        <h3 className="font-bold text-gray-800">{item.name}</h3>
        <p className="text-blue-600 font-bold">${item.price}</p>
      </div>

      <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 px-2 border">
        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white rounded"><Minus size={16}/></button>
        <span className="w-6 text-center font-bold">{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white rounded"><Plus size={16}/></button>
      </div>

      <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-2">
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default CartItem;