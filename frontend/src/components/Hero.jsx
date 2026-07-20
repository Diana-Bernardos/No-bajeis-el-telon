import React, { useState } from 'react';
import { Play, Calendar, Clock, X, Info } from 'lucide-react';

const fadeSlideUp = {
  animation: 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  opacity: 0
};

export default function Hero({ featuredShow, onOpenDetails }) {
  const [showTrailer, setShowTrailer] = useState(false);

  if (!featuredShow) return null;

  return (
    <section
      id="inicio"
      style={{
        position: 'relative',
        minHeight: '88vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '110px',
        paddingBottom: '70px',
        overflow: 'hidden',
        background: `linear-gradient(rgba(13,11,13,0.35), rgba(13,11,13,0.97)), url(${featuredShow.image_url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 25%',
      }}
    >
      {/* Luz de escenario pulsante */}
      <div style={{
        position: 'absolute',
        top: '-8%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '70%',
        height: '55%',
        background: 'radial-gradient(ellipse at center, rgba(186,24,27,0.18) 0%, transparent 70%)',
        animation: 'spotlight 6s ease-in-out infinite',
        pointerEvents: 'none',
        zIndex: 1
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '660px', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>

          {/* Badge */}
          <div style={{ ...fadeSlideUp, animationDelay: '0.1s' }}>
            <span style={{
              background: 'rgba(186,24,27,0.2)', border: '1px solid var(--color-accent-red)',
              color: 'var(--color-text-primary)', padding: '0.35rem 0.9rem',
              borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: '700',
              textTransform: 'uppercase', letterSpacing: '1.5px',
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              boxShadow: 'var(--shadow-red-neon)'
            }}>
              ⭐ Espectáculo Destacado
            </span>
          </div>

          {/* Título */}
          <h1 style={{
            ...fadeSlideUp, animationDelay: '0.25s',
            fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            fontWeight: '800', lineHeight: '1.05',
            margin: 0, textShadow: '0 4px 16px rgba(0,0,0,0.8)'
          }}>
            {featuredShow.title}
          </h1>

          {/* Subtítulo */}
          <p style={{
            ...fadeSlideUp, animationDelay: '0.4s',
            fontSize: 'clamp(1rem, 2vw, 1.35rem)',
            fontStyle: 'italic', color: 'var(--color-accent-gold)',
            fontFamily: 'var(--font-title)', fontWeight: '500'
          }}>
            {featuredShow.subtitle}
          </p>

          {/* Ficha técnica */}
          <div style={{ ...fadeSlideUp, animationDelay: '0.55s', display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Calendar size={15} /> Estreno: {featuredShow.release_year}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={15} /> {featuredShow.duration}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              🎭 {featuredShow.director}
            </span>
          </div>

          {/* Descripción */}
          <p style={{
            ...fadeSlideUp, animationDelay: '0.65s',
            fontSize: '1rem', color: 'var(--color-text-secondary)',
            lineHeight: '1.65', textShadow: '0 2px 4px rgba(0,0,0,0.5)',
            marginBottom: '0.5rem'
          }}>
            {featuredShow.description}
          </p>

          {/* Botones */}
          <div style={{ ...fadeSlideUp, animationDelay: '0.8s', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={() => setShowTrailer(true)} className="btn-red">
              <Play size={16} fill="currentColor" />
              <span>Ver Tráiler</span>
            </button>
            <button onClick={() => onOpenDetails(featuredShow)} className="btn-outline">
              <Info size={16} />
              <span>Detalles y Música</span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal del Tráiler */}
      {showTrailer && (
        <div style={{
          position: 'fixed', inset: 0,
          backgroundColor: 'rgba(0,0,0,0.93)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100, padding: '1.5rem',
          animation: 'fadeIn 0.3s cubic-bezier(0.16,1,0.3,1) forwards'
        }}>
          <div
            className="glass-panel-red"
            style={{ width: '100%', maxWidth: '900px', position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', animation: 'slideUp 0.45s cubic-bezier(0.16,1,0.3,1) 0.05s both' }}
          >
            <button
              onClick={() => setShowTrailer(false)}
              style={{
                position: 'absolute', top: '14px', right: '14px',
                backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid var(--color-glass-border)',
                borderRadius: '50%', width: '38px', height: '38px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--color-text-primary)', zIndex: 10
              }}
              className="modal-close-btn"
            >
              <X size={20} />
            </button>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe
                title={`Tráiler de ${featuredShow.title}`}
                src={`${featuredShow.video_url}?autoplay=1`}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .modal-close-btn:hover {
          background-color: var(--color-accent-red) !important;
          transform: scale(1.12) rotate(90deg);
          transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }
      `}} />
    </section>
  );
}
