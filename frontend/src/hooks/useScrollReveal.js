import { useEffect, useRef } from 'react';

/**
 * useScrollReveal
 * Hook que observa un contenedor y activa la animación "reveal" en
 * todos sus hijos directos marcados con la clase CSS "reveal".
 *
 * @param {Object} options - Opciones del IntersectionObserver
 */
export default function useScrollReveal(options = {}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Una vez animado, dejar de observar para no re-animar
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,     // Activar cuando el 12% del elemento sea visible
        rootMargin: '0px',
        ...options
      }
    );

    const container = containerRef.current;
    if (!container) return;

    // Observar todos los elementos con clase "reveal" dentro del contenedor
    const revealElements = container.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return containerRef;
}
