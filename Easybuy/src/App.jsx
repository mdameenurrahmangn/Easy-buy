import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import ProductsListing from './pages/ProductsListing';
import Cart from './pages/Cart';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductsListing />} />
      <Route path="/cart" element={<Cart />} />
      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;