import React from 'react';
import { Link } from 'react-router-dom';
import CartItemCard from '../components/CartItemCard';

const Cart = ({ cart, updateQuantity, deleteItem }) => {
  // Calculate the total cost of all items in the cart
  const subtotal = cart.reduce((sum, item) => sum + (item.cost * item.quantity), 0);
  
  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <h2>Your Cart is Empty 🛒</h2>
        <p>Looks like you haven't added any plants yet.</p>
        <Link to="/products">
          <button className="btn-primary">Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Shopping Cart</h2>
      
      <div className="cart-items-container">
        {cart.map(item => (
          <CartItemCard 
            key={item.id}
            item={item}
            updateQuantity={updateQuantity}
            deleteItem={deleteItem}
          />
        ))}
      </div>

      <div className="cart-summary">
        <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
        <div className="cart-actions">
          <Link to="/products">
            <button className="btn-secondary">Continue Shopping</button>
          </Link>
          <button className="btn-primary" onClick={() => alert("Proceeding to Checkout!")}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;