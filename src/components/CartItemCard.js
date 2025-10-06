import React from 'react';
import './CartItemCard.css'; // For styling

const CartItemCard = ({ item, updateQuantity, deleteItem }) => {
  const itemTotal = item.cost * item.quantity;
  
  return (
    <div className="cart-item-card">
      <img src={item.image} alt={item.name} className="item-thumbnail" />
      
      <div className="item-details">
        <h4>{item.name}</h4>
        <p>Unit Cost: ${item.cost.toFixed(2)}</p>
        <p className="item-total">Total: ${itemTotal.toFixed(2)}</p>
      </div>
      
      <div className="quantity-controls">
        <button onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1}>
          -
        </button>
        <span className="quantity">{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, 1)}>
          +
        </button>
      </div>
      
      <button onClick={() => deleteItem(item.id)} className="btn-delete">
        Delete
      </button>
    </div>
  );
};

export default CartItemCard;