import React, { useState, useEffect } from 'react';
import { X, Play, Music, Calendar, Clock, Sparkles } from 'lucide-react';

export default function ShowDetailsModal({ show, onClose, onPlayTrack, currentTrack }) {
  const [tracks, setTracks] = useState([]);
  const [loadingTracks, setLoadingTracks] = useState(true);

  // Cargar las canciones asociadas a este musical desde la API
  useEffect(() => {
    if (!show) return;
    
    setLoadingTracks(true);
    fetch(`http://localhost:5000/api/shows/${show.id}/tracks`)
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar canciones');
        return res.json();
      })
      .then(data => {
        setTracks(data);
        setLoadingTracks(false);
      })
      .catch(err => {
        console.error('Error al cargar canciones:', err);
        setLoadingTracks(false);
      });
  }, [show]);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 4, 5, 0.88)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 90,
      padding: '1.5rem',
      overflowY: 'auto',
      animation: 'fadeIn 0.3s cubic-bezier(0.16,1,0.3,1) forwards'
    }}>
      {/* Contenedor Principal del Modal */}
      <div 
        className="glass-panel-red"
        style={{
          width: '100%',
          maxWidth: '900px',
          position: 'relative',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '90vh',
          boxShadow: 'var(--shadow-lg), var(--shadow-red-neon)',
          animation: 'slideUp 0.45s cubic-bezier(0.16,1,0.3,1) 0.05s both'
        }}
      >
        {/* Cabecera del Modal con Imagen */}
        <div style={{
          position: 'relative',
          height: '240px',
          background: `linear-gradient(to bottom, rgba(13,11,13,0.1), var(--color-bg-secondary)), url(${show.image_url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          flexShrink: 0
        }}>
          {/* Botón Cerrar */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              backgroundColor: 'rgba(13, 11, 13, 0.8)',
              border: '1px solid var(--color-glass-border)',
              color: 'var(--color-text-primary)',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 20,
              transition: 'all var(--transition-fast)'
            }}
            className="modal-close-btn"
          >
            <X size={20} />
          </button>

          {/* Información Superpuesta en la Imagen */}
          <div style={{
            position: 'absolute',
            bottom: '16px',
            left: '24px',
            right: '24px',
            zIndex: 10
          }}>
            <h2 style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              margin: 0,
              textShadow: '0 2px 8px rgba(0,0,0,0.8)'
            }}>
              {show.title}
            </h2>
            <p style={{
              color: 'var(--color-accent-gold)',
              fontFamily: 'var(--font-title)',
              fontStyle: 'italic',
              fontSize: '1rem',
              margin: '4px 0 0 0',
              textShadow: '0 2px 4px rgba(0,0,0,0.8)'
            }}>
              {show.subtitle}
            </p>
          </div>
        </div>

        {/* Cuerpo del Modal (Scrollable) */}
        <div style={{
          padding: '24px',
          overflowY: 'auto',
          backgroundColor: 'var(--color-bg-secondary)',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          flexGrow: 1
        }}>
          {/* Grid de dos columnas para Detalles y Música */}
          <div className="modal-content-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
            
            {/* Columna Izquierda: Información de la obra */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <h4 style={{ color: 'var(--color-accent-gold)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                  Sinopsis
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
                  {show.description}
                </p>
              </div>

              {/* Ficha Técnica */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.85rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Estreno:</span>
                  <span style={{ fontWeight: '500' }}>{show.release_year}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Duración total:</span>
                  <span style={{ fontWeight: '500' }}>{show.duration}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Director:</span>
                  <span style={{ fontWeight: '500' }}>{show.director}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: '4px' }}>
                  <span style={{ color: 'var(--color-text-muted)', marginBottom: '4px' }}>Elenco destacado:</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {show.cast && show.cast.map((actor, idx) => (
                      <span key={idx} style={{
                        background: 'rgba(214, 175, 55, 0.1)',
                        color: 'var(--color-accent-gold)',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.75rem',
                        border: '1px solid rgba(214, 175, 55, 0.15)'
                      }}>
                        {actor}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Trailer de Video integrado */}
              {show.video_url && (
                <div>
                  <h4 style={{ color: 'var(--color-accent-gold)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                    Ver Escena / Tráiler
                  </h4>
                  <div style={{
                    position: 'relative',
                    paddingBottom: '56.25%',
                    height: 0,
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <iframe
                      title={`Video de ${show.title}`}
                      src={show.video_url}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        border: 'none'
                      }}
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Columna Derecha: Repertorio Musical */}
            <div>
              <h4 style={{ 
                color: 'var(--color-accent-gold)', 
                fontSize: '0.85rem', 
                textTransform: 'uppercase', 
                letterSpacing: '1px', 
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
                <Music size={16} /> Repertorio / Banda Sonora
              </h4>

              {loadingTracks ? (
                <div style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  Cargando pistas de audio...
                </div>
              ) : tracks.length === 0 ? (
                <div style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                  No hay pistas de audio disponibles para esta obra.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {tracks.map((track, index) => {
                    const isPlaying = currentTrack && currentTrack.id === track.id;
                    return (
                      <div 
                        key={track.id}
                        onClick={() => onPlayTrack(track, show)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '12px 16px',
                          borderRadius: 'var(--radius-md)',
                          background: isPlaying ? 'rgba(186, 24, 27, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                          border: isPlaying ? '1px solid var(--color-accent-red)' : '1px solid rgba(255,255,255,0.05)',
                          cursor: 'pointer',
                          transition: 'all var(--transition-fast)'
                        }}
                        className="track-row"
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{ fontSize: '0.75rem', color: isPlaying ? 'var(--color-accent-red)' : 'var(--color-text-muted)', width: '20px' }}>
                            {isPlaying ? <Sparkles size={12} className="animate-pulse-gold" /> : String(index + 1).padStart(2, '0')}
                          </span>
                          <span style={{ 
                            fontSize: '0.85rem', 
                            fontWeight: isPlaying ? '600' : '400',
                            color: isPlaying ? 'var(--color-text-primary)' : 'var(--color-text-primary)' 
                          }}>
                            {track.title}
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                            {track.duration}
                          </span>
                          <div style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            backgroundColor: isPlaying ? 'var(--color-accent-red)' : 'rgba(255, 255, 255, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: isPlaying ? 'white' : 'var(--color-accent-gold)',
                            transition: 'all var(--transition-fast)'
                          }} className="track-play-icon">
                            <Play size={12} fill="currentColor" style={{ marginLeft: isPlaying ? '0' : '2px' }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .modal-close-btn {
          transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1) !important;
        }
        .modal-close-btn:hover {
          background-color: var(--color-accent-red) !important;
          color: white !important;
          transform: scale(1.15) rotate(90deg) !important;
        }
        .track-row {
          transition: background var(--transition-fast), border-color var(--transition-fast), transform var(--transition-spring) !important;
        }
        .track-row:hover {
          background: rgba(214, 175, 55, 0.08) !important;
          border-color: rgba(214, 175, 55, 0.3) !important;
          transform: translateX(4px) !important;
        }
        .track-row:hover .track-play-icon {
          background-color: var(--color-accent-gold) !important;
          color: var(--color-bg-primary) !important;
          transform: scale(1.15) !important;
        }
        @media (max-width: 768px) {
          .modal-content-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}} />
    </div>
  );
}
