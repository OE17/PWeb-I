import React from 'react';
import Logo from './Logo';
import { footerInfoLinks, footerCategoryLinks, footerContactLinks } from '../mockData';
import './Footer.css';

/**
 * Footer Component
 * Rodapé com logo, descrição, links informativos e copyright.
 */
export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="container footer__container">
        {/* Coluna 1 — Logo e Descrição */}
        <div className="footer__brand">
          <Logo white />
          <p className="footer__description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
            ut labore et dolore magna aliqua.
          </p>
          <div className="footer__socials">
            {/* Facebook */}
            <a href="#" className="footer__social-link" aria-label="Facebook" id="social-facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="footer__social-link" aria-label="Instagram" id="social-instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2"/>
                <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="2"/>
                <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
              </svg>
            </a>
            {/* Twitter / X */}
            <a href="#" className="footer__social-link" aria-label="Twitter" id="social-twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23 3C22.0424 3.67548 20.9821 4.19211 19.86 4.53C19.2577 3.83751 18.4573 3.34669 17.567 3.12393C16.6767 2.90116 15.7395 2.9572 14.8821 3.28445C14.0247 3.61171 13.2884 4.1944 12.773 4.95372C12.2575 5.71303 11.9877 6.61234 12 7.53V8.53C10.2426 8.57557 8.50127 8.18581 6.93101 7.39545C5.36074 6.6051 4.01032 5.43868 3 4.03C3 4.03 -1 13.03 8 17.03C5.94053 18.395 3.48716 19.0785 1 19.03C10 24.03 21 19.03 21 7.53C20.9991 7.28174 20.9723 7.03421 20.92 6.79C21.9406 5.7117 22.6608 4.37959 23 2.93V3Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Coluna 2 — Informações */}
        <div className="footer__links-column">
          <h3 className="footer__links-title">Informação</h3>
          <ul className="footer__links-list">
            {footerInfoLinks.map((item, index) => (
              <li key={index}>
                <a href={item.link} className="footer__link">{item.text}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna 3 — Categorias */}
        <div className="footer__links-column">
          <h3 className="footer__links-title">Categorias</h3>
          <ul className="footer__links-list">
            {footerCategoryLinks.map((item, index) => (
              <li key={index}>
                <a href={item.link} className="footer__link">{item.text}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna 4 — Contato */}
        <div className="footer__links-column">
          <h3 className="footer__links-title">Contato</h3>
          <ul className="footer__links-list">
            {footerContactLinks.map((item, index) => (
              <li key={index}>
                <a href={item.link} className="footer__link">{item.text}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer__bottom">
        <div className="container">
          <hr className="footer__divider" />
          <p className="footer__copyright">© 2024 Digital Store</p>
        </div>
      </div>
    </footer>
  );
}
