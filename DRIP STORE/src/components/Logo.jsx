import React from 'react';
import './Logo.css';

/**
 * Logo Component
 * Exibe o logotipo "Digital Store" com ícone.
 * @param {Object} props
 * @param {boolean} props.white - Se true, renderiza em branco (para footer)
 */
export default function Logo({ white = false }) {
  return (
    <div className={`logo ${white ? 'logo--white' : ''}`}>
      <div className="logo__icon">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="4" fill={white ? '#FFFFFF' : '#C92071'} />
          <path d="M8 10L16 6L24 10V16L16 22L8 16V10Z" fill={white ? '#C92071' : '#FFFFFF'} />
          <path d="M16 14L24 10V16L16 22V14Z" fill={white ? '#991956' : '#B5B6F2'} opacity="0.8" />
        </svg>
      </div>
      <span className="logo__text">Digital Store</span>
    </div>
  );
}
