import { useState, useCallback, useRef } from 'react';

/**
 * useMouseTilt — Hook para efeito de tilt 3D seguindo o mouse.
 * Usa CSS transforms com perspective para criar profundidade.
 * Performance: apenas transform (GPU-accelerated), sem reflow.
 * 
 * @param {Object} options
 * @param {number} options.maxTilt - Inclinação máxima em graus (default: 8)
 * @param {number} options.scale - Scale no hover (default: 1.02)
 * @param {number} options.perspective - Perspectiva CSS (default: 800)
 * @param {boolean} options.glare - Ativar efeito de brilho (default: true)
 */
export default function useMouseTilt({
  maxTilt = 8,
  scale = 1.02,
  perspective = 800,
  glare = true,
} = {}) {
  const [tiltStyle, setTiltStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({});
  const ref = useRef(null);
  const rafId = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (rafId.current) cancelAnimationFrame(rafId.current);

    rafId.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Posição normalizada (-1 a 1)
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);

      // Tilt — Y é invertido para sensação natural
      const tiltX = -y * maxTilt;
      const tiltY = x * maxTilt;

      setTiltStyle({
        transform: `perspective(${perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(${scale}, ${scale}, ${scale})`,
        transition: 'transform 0.1s ease-out',
      });

      if (glare) {
        // Ângulo do brilho baseado na posição do mouse
        const glareX = ((e.clientX - rect.left) / rect.width) * 100;
        const glareY = ((e.clientY - rect.top) / rect.height) * 100;

        setGlareStyle({
          background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 60%)`,
          opacity: 1,
        });
      }
    });
  }, [maxTilt, scale, perspective, glare]);

  const handleMouseLeave = useCallback(() => {
    if (rafId.current) cancelAnimationFrame(rafId.current);

    setTiltStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
    });

    if (glare) {
      setGlareStyle({ opacity: 0 });
    }
  }, [perspective, glare]);

  return {
    ref,
    tiltStyle,
    glareStyle,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
