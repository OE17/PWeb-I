import { useEffect, useRef, useState } from 'react';

/**
 * useParallax — Hook para efeito de parallax baseado em scroll.
 * Cria profundidade movendo elementos em velocidades diferentes.
 * 
 * @param {number} speed - Multiplicador de velocidade (-1 a 1). 
 *   Positivo = move para cima mais devagar. Negativo = move contrário.
 * @param {boolean} disabled - Desabilita o efeito
 */
export default function useParallax(speed = 0.3, disabled = false) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    if (disabled) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          const el = ref.current;
          if (!el) {
            ticking.current = false;
            return;
          }

          const rect = el.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          // Só calcula quando visível
          if (rect.bottom > 0 && rect.top < windowHeight) {
            const scrolled = (windowHeight - rect.top) / (windowHeight + rect.height);
            const translateY = (scrolled - 0.5) * speed * 100;
            setOffset(translateY);
          }

          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calc

    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, disabled]);

  const style = disabled
    ? {}
    : {
        transform: `translate3d(0, ${offset}px, 0)`,
        willChange: 'transform',
      };

  return { ref, style, offset };
}
