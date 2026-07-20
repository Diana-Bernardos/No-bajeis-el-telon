import React from 'react';
import { Calendar, Play } from 'lucide-react';

export default function ShowCard({ show, onOpenDetails }) {
  // Traducir las categorías a etiquetas amigables en español con colores distintos
  const getCategoryBadge = (cat) => {
    switch (cat) {
      case 'active':
        return {
          label: 'En Cartelera',
          styles: {
            background: 'rgba(46, 117, 89, 0.2)',
            border: '1px solid #2e7559',
            color: '#4ade80'
          }
        };
      case 'production':
        return {
          label: 'En Producción',
          styles: {
            background: 'rgba(214, 175, 55, 0.15)',
            border: '1px solid var(--color-accent-gold)',
            color: 'var(--color-accent-gold)'
          }
        };
      case 'archive':
        return {
          label: 'Histórico / Archivo',
          styles: {
            background: 'rgba(100, 100, 100, 0.2)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'var(--color-text-secondary)'
          }
        };
      default:
        return {
          label: 'Contenido',
          styles: {
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'white'
          }
        };
    }
  };

  const badge = getCategoryBadge(show.category);

  return (
    <div 
      className="glass-panel show-card-container animate-fade-in"
      onClick={() => onOpenDetails(show)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '420px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all var(--transition-normal)'
      }}
    >
      {/* Contenedor de la Imagen con zoom en hover */}
      <div style={{
        width: '100%',
        height: '220px',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <img 
          src={show.image_url} 
          alt={`Póster de ${show.title}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform var(--transition-slow)'
          }}
          className="show-card-image"
        />
        {/* Overlay degradado sobre la imagen */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, transparent 60%, rgba(13, 11, 13, 0.9))'
        }} />
        
        {/* Badge de Categoría encima de la imagen */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 10 }}>
          <span style={{
            padding: '0.25rem 0.65rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.65rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            ...badge.styles
          }}>
            {badge.label}
          </span>
        </div>

        {/* Botón flotante Play encima de la imagen en hover */}
        <div 
          className="show-card-play-btn"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) scale(0.8)',
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-accent-gold)',
            color: 'var(--color-bg-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            transition: 'all var(--transition-normal)',
            zIndex: 10,
            boxShadow: 'var(--shadow-gold-neon)'
          }}
        >
          <Play size={24} fill="currentColor" style={{ marginLeft: '3px' }} />
        </div>
      </div>

      {/* Contenido de la Tarjeta */}
      <div style={{
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        justifyContent: 'space-between',
        backgroundColor: 'rgba(26, 23, 26, 0.4)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {/* Año y duración */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.75rem', color: 'var(--color-accent-gold)', fontWeight: '600' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Calendar size={12} /> {show.release_year}
            </span>
            <span>•</span>
            <span>{show.duration}</span>
          </div>

          {/* Título de la Obra */}
          <h3 style={{
            fontSize: '1.25rem',
            fontFamily: 'var(--font-title)',
            fontWeight: '700',
            lineHeight: '1.3',
            margin: 0
          }} className="show-card-title">
            {show.title}
          </h3>

          {/* Sinopsis corta */}
          <p style={{
            fontSize: '0.8rem',
            color: 'var(--color-text-secondary)',
            lineHeight: '1.5',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            margin: '0.25rem 0 0 0'
          }}>
            {show.description}
          </p>
        </div>

        {/* Ver detalles link */}
        <div style={{
          fontSize: '0.8rem',
          fontWeight: '700',
          color: 'var(--color-accent-gold)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
          marginTop: '0.5rem'
        }}>
          Ver detalles <span>&rarr;</span>
        </div>
      </div>

      {/* Estilos locales para animaciones hover */}
      <style dangerouslySetInnerHTML={{__html: `
        .show-card-container {
          transition: transform var(--transition-spring), border-color var(--transition-normal), box-shadow var(--transition-normal) !important;
        }
        .show-card-container:hover {
          border-color: var(--color-accent-gold) !important;
          box-shadow: var(--shadow-lg), var(--shadow-gold-neon) !important;
          transform: translateY(-8px) scale(1.015) !important;
        }
        .show-card-image {
          transition: transform var(--transition-slow) !important;
        }
        .show-card-container:hover .show-card-image {
          transform: scale(1.10) !important;
        }
        .show-card-play-btn {
          transition: opacity var(--transition-normal), transform var(--transition-spring) !important;
        }
        .show-card-container:hover .show-card-play-btn {
          opacity: 1 !important;
          transform: translate(-50%, -50%) scale(1) !important;
        }
        .show-card-title {
          transition: color var(--transition-fast);
        }
        .show-card-container:hover .show-card-title {
          color: var(--color-accent-gold);
        }
      `}} />
    </div>
  );
}
