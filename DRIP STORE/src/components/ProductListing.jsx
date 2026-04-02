import React from 'react';
import { useStaggerReveal } from '../hooks/useScrollReveal';
import ProductCard from './ProductCard';
import './ProductListing.css';

/**
 * ProductListing — Grid de produtos com animação stagger reveal.
 */
export default function ProductListing({ products = [] }) {
  const { containerRef, visibleItems } = useStaggerReveal(products.length, 80);

  return (
    <div className="product-listing" ref={containerRef} id="product-listing">
      {products.map((product, index) => (
        <div
          key={product.id}
          className={`stagger-item ${visibleItems.has(index) ? 'stagger-item--visible' : ''}`}
          style={{ transitionDelay: `${index * 0.06}s` }}
        >
          <ProductCard
            id={product.id}
            image={product.image}
            name={product.name}
            category={product.category}
            price={product.price}
            priceDiscount={product.priceDiscount}
            index={index}
          />
        </div>
      ))}
    </div>
  );
}
