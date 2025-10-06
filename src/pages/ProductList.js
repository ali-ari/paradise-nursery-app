import React from 'react';
import ProductCard from '../components/ProductCard';

const ProductList = ({ products, addToCart }) => {
  // 1. Get unique categories (Aromatic Plants and Medicinal Plants)
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="product-list-page">
      <h2>Our Plant Collection</h2>

      {categories.map(category => (
        <section key={category} className="plant-section">
          <h3>{category}</h3> {/* Section Heading */}
          <p className="section-description">
            {category === "Aromatic Plants" 
              ? "Discover our selection of plants that delight the senses with their beautiful fragrances." 
              : "Explore nature's pharmacy with our range of herbs and plants known for their therapeutic properties."}
          </p>
          <div className="products-grid">
            {/* Filter products by category and render a card for each */}
            {products.filter(p => p.category === category).map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={() => addToCart(product)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default ProductList;