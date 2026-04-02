import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import './Section.css';

/**
 * Section Component
 * Seção reutilizável com título, link opcional e scroll reveal animation.
 */
export default function Section({ title, titleAlign = 'left', link, children }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });

  return (
    <section className="section container" ref={ref}>
      <div className={`section__header section__header--${titleAlign} ${isVisible ? 'section__header--visible' : ''}`}>
        <h2 className="section__title">{title}</h2>
        {link && (
          <Link to={link.href} className="section__link">
            {link.text} <span className="section__link-arrow">&rsaquo;</span>
          </Link>
        )}
      </div>
      <div className={`section__content ${isVisible ? 'section__content--visible' : ''}`}>
        {children}
      </div>
    </section>
  );
}
