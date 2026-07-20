import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

/**
 * SectionWrapper
 * Envuelve una sección de la página y activa las animaciones
 * scroll-reveal en todos los hijos con clase "reveal".
 */
export default function SectionWrapper({ children, id, className = '', style = {} }) {
  const ref = useScrollReveal({ threshold: 0.08 });

  return (
    <div ref={ref} id={id} className={className} style={style}>
      {children}
    </div>
  );
}
