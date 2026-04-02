import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/Layout';
import ToastContainer from './components/ToastContainer';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductViewPage from './pages/ProductViewPage';
import './App.css';

/**
 * App — Configuração de Rotas com Providers de estado global.
 */
export default function App() {
  return (
    <Router>
      <ToastProvider>
        <CartProvider>
          <WishlistProvider>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/produtos" element={<ProductListingPage />} />
                <Route path="/product/:id" element={<ProductViewPage />} />
                <Route path="/categorias" element={<ProductListingPage />} />
                <Route path="/meus-pedidos" element={
                  <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
                    <h2 style={{ color: '#474747', fontSize: '24px' }}>Meus Pedidos</h2>
                    <p style={{ color: '#8F8F8F', marginTop: '12px' }}>Você ainda não tem pedidos.</p>
                  </div>
                } />
              </Routes>
            </Layout>
            <CartDrawer />
            <ToastContainer />
          </WishlistProvider>
        </CartProvider>
      </ToastProvider>
    </Router>
  );
}
