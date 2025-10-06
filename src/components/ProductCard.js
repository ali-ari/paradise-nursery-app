import React from 'react';
import './ProductCard.css'; // For styling

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <h4>{product.name}</h4>
      <p className="description">{product.description}</p>
      <div className="product-footer">
        <span className="cost">${product.cost.toFixed(2)}</span>
        <button onClick={onAddToCart} className="btn-add-cart">
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;