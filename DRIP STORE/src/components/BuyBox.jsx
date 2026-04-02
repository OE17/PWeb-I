import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import './BuyBox.css';

/**
 * BuyBox Component
 * Informações de conversão do produto com funcionalidade de adicionar ao carrinho.
 */
export default function BuyBox({
  product,
  name,
  reference,
  stars = 0,
  rating = 0,
  price,
  priceDiscount,
  description,
  children,
}) {
  const { addItem } = useCart();
  const { addToast } = useToast();
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);

  const hasDiscount = priceDiscount !== null && priceDiscount !== undefined;

  const handleBuy = () => {
    if (product) {
      addItem(product, selectedSize, selectedColor, quantity);
      addToast(`${name} adicionado ao carrinho! 🛒`, 'success');
    }
  };

  // Render star icons
  const renderStars = () => {
    const starElements = [];
    for (let i = 1; i <= 5; i++) {
      const filled = i <= Math.floor(stars);
      const half = !filled && i - 0.5 <= stars;

      starElements.push(
        <svg
          key={i}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="buybox__star"
        >
          <path
            d="M10 1L12.39 6.26L18.18 7.27L14.09 11.74L14.78 17.64L10 15.27L5.22 17.64L5.91 11.74L1.82 7.27L7.61 6.26L10 1Z"
            fill={filled ? '#F6AA1C' : half ? 'url(#halfGrad)' : '#E0E0E0'}
            stroke={filled || half ? '#F6AA1C' : '#E0E0E0'}
            strokeWidth="1"
          />
          {half && (
            <defs>
              <linearGradient id="halfGrad">
                <stop offset="50%" stopColor="#F6AA1C" />
                <stop offset="50%" stopColor="#E0E0E0" />
              </linearGradient>
            </defs>
          )}
        </svg>
      );
    }
    return starElements;
  };

  // Callback to update selected size/color from ProductOptions children
  const enhancedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    // Pass callbacks to option groups
    const optionGroup = child;
    // We clone children and add onSelect callbacks through the option group
    return React.cloneElement(optionGroup, {
      onSizeChange: (size) => setSelectedSize(size),
      onColorChange: (color) => setSelectedColor(color),
    });
  });

  return (
    <div className="buybox" id="product-buybox">
      {/* Name */}
      <h1 className="buybox__name">{name}</h1>

      {/* Reference */}
      {reference && <span className="buybox__reference">{reference}</span>}

      {/* Rating */}
      <div className="buybox__rating">
        <div className="buybox__stars">{renderStars()}</div>
        <span className="buybox__rating-count">({rating} avaliações)</span>
      </div>

      {/* Price */}
      <div className="buybox__prices">
        {hasDiscount ? (
          <>
            <span className="buybox__price buybox__price--original">
              De R${price.toFixed(2).replace('.', ',')}
            </span>
            <span className="buybox__price buybox__price--discount">
              R${priceDiscount.toFixed(2).replace('.', ',')}
            </span>
          </>
        ) : (
          <span className="buybox__price buybox__price--discount">
            R${price.toFixed(2).replace('.', ',')}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="buybox__description">{description}</p>

      {/* Product Options (children) */}
      <div className="buybox__options">{children}</div>

      {/* Quantity selector */}
      <div className="buybox__quantity">
        <span className="buybox__quantity-label">Quantidade</span>
        <div className="buybox__quantity-controls">
          <button
            className="buybox__quantity-btn"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
          >
            −
          </button>
          <span className="buybox__quantity-value">{quantity}</span>
          <button
            className="buybox__quantity-btn"
            onClick={() => setQuantity((q) => q + 1)}
          >
            +
          </button>
        </div>
      </div>

      {/* Buy Button */}
      <button className="buybox__buy-btn" id="buy-btn" onClick={handleBuy}>
        COMPRAR
      </button>
    </div>
  );
}
