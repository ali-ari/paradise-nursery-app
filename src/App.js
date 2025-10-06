import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import Cart from './pages/Cart';
import { initialProducts } from './data';

function App() {
  // Cart state: an array of { id, name, cost, image, quantity }
  const [cart, setCart] = useState([]);

  // Function to add a product to the cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);

      if (existingItem) {
        // Increase quantity if item already exists
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Add new item with quantity 1
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Function to update item quantity (for Cart.js)
  const updateQuantity = (id, delta) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + delta } : item
      ).filter(item => item.quantity > 0); // Remove if quantity hits 0
      return updatedCart;
    });
  };

  // Function to delete an item (for Cart.js)
  const deleteItem = (id) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== id));
  };

  return (
    <Router>
      <Navbar cartItemCount={cart.length} /> {/* Navigation bar */}
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} /> {/* Landing Page */}
          <Route 
            path="/products" 
            element={<ProductList products={initialProducts} addToCart={addToCart} />} 
          /> {/* Product Listing Page */}
          <Route 
            path="/cart" 
            element={<Cart 
              cart={cart} 
              updateQuantity={updateQuantity} 
              deleteItem={deleteItem} 
            />} 
          /> {/* Shopping Cart Page */}
        </Routes>
      </main>
    </Router>
  );
}

export default App;