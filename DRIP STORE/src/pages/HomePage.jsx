import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Gallery from '../components/Gallery';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import useScrollReveal from '../hooks/useScrollReveal';
import useParallax from '../hooks/useParallax';
import { heroBannerData, collectionsData, productsData } from '../mockData';
import './HomePage.css';

/**
 * HomePage — Rota: /
 * Página inicial com hero banner animado, coleções com 3D e produtos em alta.
 */
export default function HomePage() {
  const trendingProducts = productsData.slice(0, 8);

  // Hero content animation
  const [heroLoaded, setHeroLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 150);
    return () => clearTimeout(timer);
  }, []);

  // Parallax for decorative dots
  const { ref: dotsParallaxRef, style: dotsParallaxStyle } = useParallax(0.2);

  // Scroll reveal for sections
  const { ref: collectionsRef, isVisible: collectionsVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: productsRef, isVisible: productsVisible } = useScrollReveal({ threshold: 0.05 });

  // 3D tilt for collection cards
  const handleCollectionMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const tiltX = (y - 0.5) * -8;
    const tiltY = (x - 0.5) * 8;
    card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
  };

  const handleCollectionMouseLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div className="home-page" id="home-page">
      {/* Hero Banner Gallery */}
      <div className="home-page__hero">
        <Gallery
          images={heroBannerData.map((b) => ({ src: b.src }))}
          height="500px"
          radius="0"
          className="home-page__gallery"
        />
        {/* Hero overlay content with stagger entrance */}
        <div className="home-page__hero-overlay container">
          <div className={`home-page__hero-content ${heroLoaded ? 'home-page__hero-content--loaded' : ''}`}>
            <span className="home-page__hero-subtitle home-page__hero-anim" style={{ transitionDelay: '0.2s' }}>
              {heroBannerData[0].subtitle}
            </span>
            <h1 className="home-page__hero-title home-page__hero-anim" style={{ transitionDelay: '0.35s' }}>
              {heroBannerData[0].title}
            </h1>
            <p className="home-page__hero-description home-page__hero-anim" style={{ transitionDelay: '0.5s' }}>
              {heroBannerData[0].description}
            </p>
            <Link to="/produtos" className="home-page__hero-btn home-page__hero-anim btn-ripple" style={{ transitionDelay: '0.65s', display: 'inline-block', textDecoration: 'none' }} id="hero-cta-btn">
              Ver Ofertas
            </Link>
          </div>
          {/* Decorative floating dots with parallax */}
          <div className="home-page__hero-dots" ref={dotsParallaxRef} style={dotsParallaxStyle}>
            {Array.from({ length: 36 }).map((_, i) => (
              <span
                key={i}
                className="home-page__hero-dot"
                style={{
                  animationDelay: `${i * 0.04}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Coleções em Destaque — 3D Cards */}
      <div ref={collectionsRef}>
        <Section
          title="Coleções em destaque"
          titleAlign="center"
          link={{ text: 'Ver todos', href: '/produtos' }}
        >
          <div className={`home-page__collections ${collectionsVisible ? 'home-page__collections--visible' : ''}`}>
            {collectionsData.map((col, index) => (
              <div
                key={col.id}
                className="home-page__collection-card"
                style={{ transitionDelay: `${index * 0.12}s` }}
                onMouseMove={handleCollectionMouseMove}
                onMouseLeave={handleCollectionMouseLeave}
              >
                <div className="home-page__collection-image-wrapper">
                  <img
                    src={col.image}
                    alt={col.subtitle}
                    className="home-page__collection-image"
                    loading="lazy"
                  />
                  <div className="home-page__collection-shine" />
                  <span className="home-page__collection-badge">{col.title}</span>
                </div>
                <p className="home-page__collection-subtitle">{col.subtitle}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Produtos em Alta — Stagger Reveal */}
      <div ref={productsRef} className={`reveal ${productsVisible ? 'reveal--visible' : ''}`}>
        <Section
          title="Produtos em alta"
          titleAlign="left"
          link={{ text: 'Ver todos', href: '/produtos' }}
        >
          <ProductListing products={trendingProducts} />
        </Section>
      </div>
    </div>
  );
}
