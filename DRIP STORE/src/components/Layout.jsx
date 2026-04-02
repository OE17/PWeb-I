import React from 'react';
import Header from './Header';
import Footer from './Footer';
import './Layout.css';

/**
 * Layout Component
 * Wrapper global que engloba Header + children + Footer.
 */
export default function Layout({ children }) {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
