import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * useScrollReveal — Hook para animações acionadas por scroll (Intersection Observer).
 * Elementos aparecem com animação quando entram no viewport.
 * Performance: usa IntersectionObserver (sem scroll listener), animações via CSS classes.
 *
 * @param {Object} options
 * @param {number} options.threshold - Percentual visível para acionar (default: 0.15)
 * @param {string} options.rootMargin - Margem extra (default: "0px 0px -50px 0px")
 * @param {boolean} options.once - Animar apenas uma vez (default: true)
 */
export default function useScrollReveal({
  threshold = 0.15,
  rootMargin = '0px 0px -50px 0px',
  once = true,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Respeita prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.unobserve(element);
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}

/**
 * useStaggerReveal — Hook para revelar múltiplos itens em sequência.
 * Retorna um array de refs e states para cada item.
 *
 * @param {number} count - Número de itens
 * @param {number} staggerDelay - Delay entre cada item em ms (default: 80)
 */
export function useStaggerReveal(count, staggerDelay = 80) {
  const containerRef = useRef(null);
  const [visibleItems, setVisibleItems] = useState(new Set());

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisibleItems(new Set(Array.from({ length: count }, (_, i) => i)));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Stagger reveal each child
          for (let i = 0; i < count; i++) {
            setTimeout(() => {
              setVisibleItems((prev) => new Set([...prev, i]));
            }, i * staggerDelay);
          }
          observer.unobserve(container);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(container);

    return () => observer.unobserve(container);
  }, [count, staggerDelay]);

  return { containerRef, visibleItems };
}
