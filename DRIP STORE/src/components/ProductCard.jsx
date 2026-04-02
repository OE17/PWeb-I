import React, { useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { productsData } from '../mockData';
import './ProductCard.css';

/**
 * ProductCard Component
 * Card de produto com efeito tilt 3D, wishlist e quick-add.
 */
export default function ProductCard({ id, image, name, category, price, priceDiscount, index = 0 }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const { addToast } = useToast();
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const rafRef = useRef(null);

  const hasDiscount = priceDiscount !== null && priceDiscount !== undefined;
  const discountPercent = hasDiscount
    ? Math.round(((price - priceDiscount) / price) * 100)
    : 0;
  const isFav = isInWishlist(id);

  // 3D Tilt Effect
  const handleMouseMove = useCallback((e) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const tiltX = (y - 0.5) * -12;
      const tiltY = (x - 0.5) * 12;

      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.03, 1.03, 1)`;

      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 60%)`;
        glareRef.current.style.opacity = '1';
      }
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const card = cardRef.current;
    if (card) {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  }, []);

  // Ripple effect on buttons
  const createRipple = useCallback((e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    ripple.className = 'btn-ripple__effect';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }, []);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(id);
    addToast(
      isFav ? 'Removido da lista de desejos' : 'Adicionado à lista de desejos ♥',
      isFav ? 'info' : 'success'
    );
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    createRipple(e);
    const product = productsData.find((p) => p.id === id);
    if (product) {
      addItem(product, product.sizes?.[0], product.colors?.[0], 1);
      addToast(`${name} adicionado ao carrinho!`, 'success');
    }
  };

  return (
    <Link
      to={`/product/${id}`}
      className="product-card tilt-card"
      id={`product-card-${id}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transitionDelay: `${index * 0.05}s` }}
    >
      {/* 3D Glare overlay */}
      <div className="tilt-card__glare" ref={glareRef} />

      <div className="product-card__image-wrapper">
        <img src={image} alt={name} className="product-card__image" loading="lazy" />
        {hasDiscount && (
          <span className="product-card__badge">{discountPercent}% OFF</span>
        )}

        {/* Wishlist button */}
        <button
          className={`product-card__wishlist ${isFav ? 'product-card__wishlist--active' : ''}`}
          onClick={handleWishlistToggle}
          aria-label={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill={isFav ? '#C92071' : 'none'}>
            <path d="M17.37 3.84C16.92 3.39 16.39 3.04 15.8 2.8C15.22 2.57 14.59 2.45 13.96 2.45C13.32 2.45 12.7 2.57 12.11 2.8C11.53 3.04 11 3.39 10.55 3.84L10 4.39L9.45 3.84C8.55 2.94 7.33 2.45 6.04 2.45C4.76 2.45 3.53 2.94 2.63 3.84C1.73 4.74 1.25 5.97 1.25 7.25C1.25 8.54 1.73 9.76 2.63 10.66L10 18L17.37 10.66C17.82 10.21 18.17 9.67 18.41 9.09C18.64 8.5 18.77 7.88 18.77 7.25C18.77 6.62 18.64 5.99 18.41 5.41C18.17 4.83 17.82 4.29 17.37 3.84Z" stroke={isFav ? '#C92071' : 'currentColor'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Quick add to cart */}
        <button className="product-card__quick-add btn-ripple" onClick={handleQuickAdd} aria-label="Adicionar ao carrinho">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M9 22C9.55 22 10 21.55 10 21C10 20.45 9.55 20 9 20C8.45 20 8 20.45 8 21C8 21.55 8.45 22 9 22Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M20 22C20.55 22 21 21.55 21 21C21 20.45 20.55 20 20 20C19.45 20 19 20.45 19 21C19 21.55 19.45 22 20 22Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M1 1H5L7.68 14.39C7.77 14.85 8.02 15.26 8.39 15.56C8.75 15.85 9.21 16.01 9.68 16H19.4C19.87 16.01 20.33 15.85 20.69 15.56C21.06 15.26 21.31 14.85 21.4 14.39L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Adicionar</span>
        </button>
      </div>

      <div className="product-card__info">
        {category && <span className="product-card__category">{category}</span>}
        <h3 className="product-card__name" title={name}>{name}</h3>
        <div className="product-card__prices">
          {hasDiscount ? (
            <>
              <span className="product-card__price product-card__price--original">${price}</span>
              <span className="product-card__price product-card__price--discount">${priceDiscount}</span>
            </>
          ) : (
            <span className="product-card__price">${price}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
