import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create the Context
const StoreContext = createContext();

// 2. Mock Product Data (You can move this to src/data/products.js later)
const PRODUCTS = [
  { 
    id: 1, 
    name: "Ultra Wireless Headphones", 
    price: 299.00, 
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    description: "Experience studio-quality sound with 40-hour battery life."
  },
  { 
    id: 2, 
    name: "Smart Watch Series Z", 
    price: 199.00, 
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    description: "Track your health, sleep, and fitness in real-time."
  },
  { 
    id: 3, 
    name: "Mechanical Gaming Keyboard", 
    price: 129.00, 
    category: "Computing",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500",
    description: "Tactile switches for the ultimate typing and gaming experience."
  },
  { 
    id: 4, 
    name: "Premium Water Bottle", 
    price: 35.00, 
    category: "Lifestyle",
    image: "https://m.media-amazon.com/images/I/61SbuArspVS.jpg",
    description: "Insulated stainless steel keeps drinks cold for 24 hours."
  },
  { 
    id: 5, 
    name: "65W GaN Fast Wall Charger", 
    price: 1000.00, 
    category: "Audio",
    image: "https://m.media-amazon.com/images/I/61NUREVUfuL._SX679_.jpg",
    description: "Experience studio-quality sound with 40-hour battery life."
  },
  { 
    id: 6, 
    name: "Mobilife Selfie Stick with Light 41", 
    price: 1000.00, 
    category: "Wearables",
    image: "https://m.media-amazon.com/images/I/619tGo6dY5L._SX522_.jpg",
    description: "Track your health, sleep, and fitness in real-time."
  },
  { 
    id: 7, 
    name: "Samsung Galaxy Watch6 Classic", 
    price: 15000.00, 
    category: "Computing",
    image: "https://m.media-amazon.com/images/I/71sRBqqrOpL._SX679_.jpg",
    description: "Tactile switches for the ultimate typing and gaming experience."
  },
  { 
    id: 8, 
    name: "Living Origami Mini Table", 
    price: 1000.00, 
    category: "Lifestyle",
    image: "https://m.media-amazon.com/images/I/71hhIaG3v3L._SX522_.jpg",
    description: "Insulated stainless steel keeps drinks cold for 24 hours."
  },
];

export const StoreProvider = ({ children }) => {
  // 3. Initialize Cart State from LocalStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart_items');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 4. Sync Cart to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart_items', JSON.stringify(cart));
  }, [cart]);

  // 5. Add to Cart Logic
  const addToCart = (product) => {
    setCart((prevCart) => {
      // Check if product already exists in cart
      const existingItem = prevCart.find((item) => item.id === product.id);
      
      if (existingItem) {
        // Increment quantity of existing item
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Add new item with quantity 1
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // 6. Remove from Cart
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // 7. Update Quantity (Plus/Minus)
  const updateQuantity = (productId, delta) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      })
    );
  };

  // 8. Derived State (Calculated automatically)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // 9. Provide the values to the app
  return (
    <StoreContext.Provider value={{ 
      products: PRODUCTS, 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      cartCount, 
      cartTotal 
    }}>
      {children}
    </StoreContext.Provider>
  );
};

// 10. Custom Hook for easy access
export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};