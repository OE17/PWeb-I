import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Logo from './Logo';
import './Header.css';

/**
 * Header Component
 * Barra superior com Logo, busca, autenticação, carrinho e navegação.
 * Agora integrado com CartContext para badge dinâmico.
 */
export default function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { totalItems, toggleCart } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/produtos?filter=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header" id="main-header">
      <div className="header__top container">
        {/* Hamburger button (mobile) */}
        <button
          className="header__hamburger"
          onClick={toggleMenu}
          aria-label="Menu de navegação"
          id="hamburger-btn"
        >
          <span className={`hamburger-line ${menuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'active' : ''}`}></span>
        </button>

        {/* Logo */}
        <NavLink to="/" className="header__logo-link" onClick={closeMenu}>
          <Logo />
        </NavLink>

        {/* Search bar */}
        <form className="header__search" onSubmit={handleSearch} id="search-form">
          <input
            type="text"
            className="header__search-input"
            placeholder="Pesquisar produto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="search-input"
          />
          <button type="submit" className="header__search-btn" aria-label="Buscar" id="search-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="#8F8F8F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19 19L14.65 14.65" stroke="#8F8F8F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>

        {/* Auth actions */}
        <div className="header__actions">
          <a href="#" className="header__register" id="register-link">Cadastre-se</a>
          <button className="header__login-btn" id="login-btn">Entrar</button>
        </div>

        {/* Cart */}
        <button
          className="header__cart"
          aria-label="Carrinho"
          id="cart-btn"
          onClick={toggleCart}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" stroke="#474747" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z" stroke="#474747" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6" stroke="#474747" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {totalItems > 0 && (
            <span className="header__cart-badge" key={totalItems}>{totalItems}</span>
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`} id="main-nav">
        <div className="container header__nav-container">
          <div className="header__nav-mobile-header">
            <span className="header__nav-mobile-title">Páginas</span>
          </div>

          <NavLink to="/" className={({ isActive }) => `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`} onClick={closeMenu} end>
            Home
          </NavLink>
          <NavLink to="/produtos" className={({ isActive }) => `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`} onClick={closeMenu}>
            Produtos
          </NavLink>
          <NavLink to="/categorias" className={({ isActive }) => `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`} onClick={closeMenu}>
            Categorias
          </NavLink>
          <NavLink to="/meus-pedidos" className={({ isActive }) => `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`} onClick={closeMenu}>
            Meus Pedidos
          </NavLink>

          <div className="header__nav-mobile-auth">
            <button className="header__nav-mobile-login" id="mobile-login-btn">Entrar</button>
            <a href="#" className="header__nav-mobile-register" id="mobile-register-link">Cadastre-se</a>
          </div>
        </div>
      </nav>

      {menuOpen && <div className="header__overlay" onClick={closeMenu}></div>}
    </header>
  );
}
