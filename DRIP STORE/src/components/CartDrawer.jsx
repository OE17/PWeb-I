import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartDrawer.css';

/**
 * CartDrawer — Painel lateral do carrinho de compras.
 */
export default function CartDrawer() {
  const { items, isOpen, totalItems, totalPrice, closeCart, removeItem, updateQuantity, clearCart } = useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="cart-drawer__overlay" onClick={closeCart} />}

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`} id="cart-drawer">
        {/* Header */}
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M1 1H5L7.68 14.39C7.77 14.85 8.02 15.26 8.39 15.56C8.75 15.85 9.21 16.01 9.68 16H19.4C19.87 16.01 20.33 15.85 20.69 15.56C21.06 15.26 21.31 14.85 21.4 14.39L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Meu Carrinho
            <span className="cart-drawer__count">({totalItems})</span>
          </h2>
          <button className="cart-drawer__close" onClick={closeCart} aria-label="Fechar carrinho" id="close-cart-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" opacity="0.3">
                <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M1 1H5L7.68 14.39C7.77 14.85 8.02 15.26 8.39 15.56C8.75 15.85 9.21 16.01 9.68 16H19.4C19.87 16.01 20.33 15.85 20.69 15.56C21.06 15.26 21.31 14.85 21.4 14.39L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p className="cart-drawer__empty-text">Seu carrinho está vazio</p>
              <Link to="/produtos" className="cart-drawer__empty-link" onClick={closeCart}>
                Explorar produtos
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.cartId} className="cart-drawer__item" id={`cart-item-${item.cartId}`}>
                <Link to={`/product/${item.id}`} className="cart-drawer__item-image" onClick={closeCart}>
                  <img src={item.image} alt={item.name} loading="lazy" />
                </Link>
                <div className="cart-drawer__item-info">
                  <Link to={`/product/${item.id}`} className="cart-drawer__item-name" onClick={closeCart}>
                    {item.name}
                  </Link>
                  <div className="cart-drawer__item-details">
                    {item.selectedSize && (
                      <span className="cart-drawer__item-detail">Tam: {item.selectedSize}</span>
                    )}
                    {item.selectedColor && (
                      <span
                        className="cart-drawer__item-color"
                        style={{ background: item.selectedColor }}
                        title={`Cor: ${item.selectedColor}`}
                      />
                    )}
                  </div>
                  <div className="cart-drawer__item-bottom">
                    <div className="cart-drawer__item-qty">
                      <button
                        className="cart-drawer__qty-btn"
                        onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                        aria-label="Diminuir"
                      >
                        −
                      </button>
                      <span className="cart-drawer__qty-value">{item.quantity}</span>
                      <button
                        className="cart-drawer__qty-btn"
                        onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                        aria-label="Aumentar"
                      >
                        +
                      </button>
                    </div>
                    <span className="cart-drawer__item-price">
                      R${((item.priceDiscount || item.price) * item.quantity).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>
                <button
                  className="cart-drawer__item-remove"
                  onClick={() => removeItem(item.cartId)}
                  aria-label="Remover item"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M2 4H14M5 4V2.67C5 2.3 5.3 2 5.67 2H10.33C10.7 2 11 2.3 11 2.67V4M6.33 7.33V11.33M9.67 7.33V11.33M12.67 4V13.33C12.67 13.7 12.37 14 12 14H4C3.63 14 3.33 13.7 3.33 13.33V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__subtotal">
              <span>Subtotal</span>
              <span className="cart-drawer__subtotal-price">
                R${totalPrice.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <button className="cart-drawer__checkout-btn" id="checkout-btn">
              FINALIZAR COMPRA
            </button>
            <button className="cart-drawer__clear-btn" onClick={clearCart} id="clear-cart-btn">
              Limpar carrinho
            </button>
          </div>
        )}
      </div>
    </>
  );
}
