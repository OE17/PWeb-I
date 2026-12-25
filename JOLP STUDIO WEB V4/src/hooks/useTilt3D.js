import { useEffect, useRef } from 'react';

const RESET_TRANSFORM = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';

export function useTilt3D(intensity = 5) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReducedMotion || !supportsHover) return;

    const handleMouseMove = (event) => {
      const { left, top, width, height } = element.getBoundingClientRect();
      const x = (event.clientX - left) / width - 0.5;
      const y = (event.clientY - top) / height - 0.5;

      element.style.transform = `perspective(1000px) rotateX(${y * intensity}deg) rotateY(${x * intensity}deg)`;
    };

    const handleMouseLeave = () => {
      element.style.transform = RESET_TRANSFORM;
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.style.transform = '';
    };
  }, [intensity]);

  return elementRef;
}
