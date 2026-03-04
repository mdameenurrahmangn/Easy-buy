import { Link } from 'react-router-dom';
import { ShoppingCart, Store } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const { cartCount } = useStore();
  console.log("Navbar is rendering...");

  return (
    <nav className="bg-white shadow-sm p-4 flex justify-between items-center h-16">
      <Link to="/" className="text-xl font-bold text-blue-600 flex items-center gap-2">
        <Store /> EasyBuy
      </Link>
      <div className="flex gap-4 items-center">
        <Link to="/products">Shop</Link>
        <Link to="/cart" className="flex items-center gap-1">
          <ShoppingCart /> <span>({cartCount})</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;