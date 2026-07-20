import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShowCard from './components/ShowCard';
import ShowDetailsModal from './components/ShowDetailsModal';
import AudioPlayer from './components/AudioPlayer';
import ContactForm from './components/ContactForm';
import InstagramFeed from './components/InstagramFeed';
import SectionWrapper from './components/SectionWrapper';
import { Star, ArrowRight, ShieldCheck, Heart, Users, Sparkles, Compass, Music } from 'lucide-react';

export default function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSection, setActiveSection] = useState('inicio');
  const [selectedShow, setSelectedShow] = useState(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [playingShow, setPlayingShow] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch('http://localhost:5000/api/shows')
      .then(res => {
        if (!res.ok) throw new Error('Error al conectar con el servidor backend');
        return res.json();
      })
      .then(data => { setShows(data); setLoading(false); })
      .catch(err => {
        setError('No se pudieron cargar los musicales. Asegúrate de iniciar la API en el backend.');
        setLoading(false);
      });
  }, []);

  const featuredShow = shows.length > 0 ? shows[0] : null;
  const filteredShows = shows.filter(s => filter === 'all' || s.category === filter);
  const handlePlayTrack = (track, show) => { setCurrentTrack(track); setPlayingShow(show); };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div className="ambient-glow" />
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {loading ? (
        <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '3px solid var(--color-accent-gold)', borderTopColor: 'transparent', animation: 'spin 0.9s linear infinite' }} />
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Cargando catálogo teatral...</p>
        </div>
      ) : error ? (
        <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.5rem', padding: '2rem', textAlign: 'center' }}>
          <div style={{ color: 'var(--color-accent-red)', fontSize: '3rem' }}>⚠️</div>
          <h2>Conexión Fallida con el Backend</h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: '500px' }}>{error}</p>
          <button onClick={() => window.location.reload()} className="btn-gold">Reintentar</button>
        </div>
      ) : (
        <>
          {/* ── HERO ─────────────────────────────────────── */}
          {featuredShow && (
            <Hero featuredShow={featuredShow} onOpenDetails={setSelectedShow} />
          )}

          {/* ── CATÁLOGO / ESPECTÁCULOS ───────────────────── */}
          <SectionWrapper
            id="espectaculos"
            style={{ padding: '90px 0', backgroundColor: 'rgba(13, 11, 13, 0.3)' }}
          >
            <div className="container">
              {/* Cabecera */}
              <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ color: 'var(--color-accent-gold)', fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '2px' }}>
                    Repertorio Completo
                  </span>
                  <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '700', margin: 0 }}>
                    Nuestras Obras
                  </h2>
                </div>
                {/* Filtros */}
                <div className="reveal delay-1" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[
                    { id: 'all', label: 'Todas' },
                    { id: 'active', label: 'En Cartelera' },
                    { id: 'amae_company', label: 'Amae Company' },
                    { id: 'amateur', label: 'Teatro Amateur' },
                    { id: 'archive', label: 'Históricos' }
                  ].map(btn => (
                    <button
                      key={btn.id}
                      onClick={() => setFilter(btn.id)}
                      style={{
                        padding: '0.45rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: '600',
                        backgroundColor: filter === btn.id ? 'var(--color-accent-gold)' : 'rgba(255,255,255,0.03)',
                        color: filter === btn.id ? 'var(--color-bg-primary)' : 'var(--color-text-secondary)',
                        border: `1px solid ${filter === btn.id ? 'var(--color-accent-gold)' : 'rgba(255,255,255,0.08)'}`,
                      }}
                      className="filter-btn"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid de tarjetas — cada ShowCard ya trae su propia clase reveal */}
              {filteredShows.length === 0 ? (
                <div className="reveal" style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
                  No se encontraron espectáculos en esta categoría.
                </div>
              ) : (
                <div className="shows-grid">
                  {filteredShows.map((show, i) => (
                    <div key={show.id} className={`reveal delay-${Math.min(i % 4, 3) + 1}`} style={{ transitionDelay: `${(i % 4) * 0.12}s` }}>
                      <ShowCard show={show} onOpenDetails={setSelectedShow} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </SectionWrapper>

          {/* ── AMAE COMPANY ─────────────────────────────── */}
          <SectionWrapper
            id="amae-company"
            style={{ padding: '90px 0', backgroundColor: 'var(--color-bg-secondary)', borderTop: '1px solid rgba(255,255,255,0.03)' }}
          >
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '55px' }}>
              <div className="amae-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>

                {/* Texto */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="reveal">
                    <span style={{
                      background: 'rgba(214, 175, 55, 0.15)', border: '1px solid var(--color-accent-gold)',
                      color: 'var(--color-accent-gold)', padding: '4px 14px', borderRadius: 'var(--radius-full)',
                      fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px'
                    }}>
                      Nuestra Compañía Oficial
                    </span>
                  </div>
                  <h2 className="reveal delay-1" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '700' }}>
                    Amae Company
                  </h2>
                  <p className="reveal delay-2" style={{ color: 'var(--color-text-secondary)', lineHeight: '1.75', fontSize: '0.95rem' }}>
                    Amae Company es nuestro sello teatral profesional dedicado a la creación y representación de obras de teatro musical de gran formato, con rigor musical, puestas en escena vanguardistas y elencos comprometidos.
                  </p>
                  <div className="reveal delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Star size={17} style={{ color: 'var(--color-accent-gold)', fill: 'var(--color-accent-gold)', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.9rem' }}>Producciones profesionales exclusivas con licencias oficiales.</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Compass size={17} style={{ color: 'var(--color-accent-gold)', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.9rem' }}>Dirección musical y escenografía original en cada montaje.</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <ShieldCheck size={17} style={{ color: 'var(--color-accent-gold)', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.9rem' }}>Elencos galardonados nacional e internacionalmente.</span>
                    </div>
                  </div>
                  <div className="reveal delay-3">
                    <button onClick={() => setFilter('amae_company')} className="btn-gold">
                      <span>Ver Obras de Amae Co.</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Imagen */}
                <div className="reveal delay-1" style={{ position: 'relative', height: '380px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                  <img
                    src="https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80"
                    alt="Amae Company en escena"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform var(--transition-slow)' }}
                    className="amae-img"
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13,11,13,0.75), transparent)' }} />
                  <div className="glass-panel" style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', padding: '14px 18px', borderLeft: '3px solid var(--color-accent-gold)' }}>
                    <p style={{ fontStyle: 'italic', fontSize: '0.85rem', margin: 0 }}>
                      "Cada función es el estreno de una nueva vida en el escenario."
                    </p>
                  </div>
                </div>
              </div>

              {/* Feed de Instagram Amae Company */}
              <div className="reveal delay-2 glass-panel" style={{ padding: '30px', borderLeft: '4px solid var(--color-accent-gold)' }}>
                <InstagramFeed section="amae_company" title="Novedades de @amae.company en Instagram" />
              </div>
            </div>
          </SectionWrapper>

          {/* ── TEATRO AMATEUR ────────────────────────────── */}
          <SectionWrapper
            id="teatro-amateur"
            style={{ padding: '90px 0', background: 'linear-gradient(to bottom, rgba(22,14,18,0.5), rgba(13,11,13,0.95))' }}
          >
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '55px' }}>
              <div className="amateur-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>

                {/* Imagen */}
                <div className="reveal amateur-img-col" style={{ position: 'relative', height: '380px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                  <img
                    src="https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=800&q=80"
                    alt="Ensayo Teatro Amateur"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform var(--transition-slow)' }}
                    className="amateur-img"
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13,11,13,0.75), transparent)' }} />
                </div>

                {/* Texto */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="reveal">
                    <span style={{
                      background: 'rgba(186, 24, 27, 0.15)', border: '1px solid var(--color-accent-red)',
                      color: 'var(--color-accent-red)', padding: '4px 14px', borderRadius: 'var(--radius-full)',
                      fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px',
                      boxShadow: 'var(--shadow-red-neon)'
                    }}>
                      Espacio de Formación y Comunidad
                    </span>
                  </div>
                  <h2 className="reveal delay-1" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '700' }}>
                    Teatro Amateur
                  </h2>
                  <p className="reveal delay-2" style={{ color: 'var(--color-text-secondary)', lineHeight: '1.75', fontSize: '0.95rem' }}>
                    Nuestro espacio amateur ofrece talleres de canto, interpretación y coreografía para aficionados de todas las edades. Cada año producimos montajes comunitarios que llevan el teatro musical hasta el corazón de los barrios.
                  </p>
                  <div className="reveal delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Users size={17} style={{ color: 'var(--color-accent-red)', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.9rem' }}>Talleres de canto e interpretación para todas las edades.</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Sparkles size={17} style={{ color: 'var(--color-accent-red)', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.9rem' }}>Montajes anuales abiertos a toda la comunidad local.</span>
                    </div>
                  </div>
                  <div className="reveal delay-3">
                    <button onClick={() => setFilter('amateur')} className="btn-red">
                      <span>Ver Obras Amateur</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Feed de Instagram Teatro Amateur */}
              <div className="reveal delay-2 glass-panel-red" style={{ padding: '30px' }}>
                <InstagramFeed section="amateur" title="Noticias del Taller Amateur @teatro.amateur.amae" />
              </div>
            </div>
          </SectionWrapper>

          {/* ── MÚSICA / COMUNIDAD ─────────────────────────── */}
          <SectionWrapper
            id="musica"
            style={{ padding: '90px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}
          >
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div style={{ textAlign: 'center' }}>
                <span className="reveal" style={{ display: 'block', color: 'var(--color-accent-gold)', fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '2px', marginBottom: '8px' }}>
                  Escucha y Siente
                </span>
                <h2 className="reveal delay-1" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '700' }}>
                  Música y Comunidad
                </h2>
                <p className="reveal delay-2" style={{ color: 'var(--color-text-secondary)', maxWidth: '580px', margin: '10px auto 0 auto', fontSize: '0.95rem', lineHeight: '1.7' }}>
                  Haz clic en cualquier obra del catálogo para ver su repertorio musical, o explora las últimas publicaciones de nuestra comunidad.
                </p>
              </div>

              {/* Reproductor de muestra */}
              {shows.length > 0 && (
                <div className="reveal delay-2 glass-panel" style={{ padding: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '72px', height: '72px', borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0 }}>
                      <img src={shows[0].image_url} alt={shows[0].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.1rem', margin: 0 }}>Obertura Sinfónica Principal</h4>
                      <p style={{ color: 'var(--color-accent-gold)', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
                        {shows[0].title}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handlePlayTrack({
                      id: 999,
                      title: 'Obertura Sinfónica',
                      audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                      duration: '2:51'
                    }, shows[0])}
                    className="btn-red"
                  >
                    <Music size={16} />
                    <span>Reproducir Obertura</span>
                  </button>
                </div>
              )}

              {/* Feed general de comunidad */}
              <div className="reveal delay-3 glass-panel" style={{ padding: '32px' }}>
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.6rem', margin: 0, fontFamily: 'var(--font-title)' }}>Únete a la Comunidad</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: '8px 0 0 0' }}>
                    Sube tus fotos y videos con el hashtag <strong>#NoBajeisElTelon</strong> y aparecerás en nuestro feed.
                  </p>
                </div>
                <InstagramFeed section="general" title="Feed de la Comunidad: #NoBajeisElTelon" />
              </div>
            </div>
          </SectionWrapper>

          {/* ── CONTACTO ─────────────────────────────────── */}
          <SectionWrapper id="contacto-wrapper">
            <ContactForm />
          </SectionWrapper>
        </>
      )}

      {/* Footer */}
      <footer style={{ backgroundColor: 'rgba(5, 4, 5, 0.97)', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '48px 0 110px 0' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: '1.4rem', fontWeight: '700', letterSpacing: '1px' }}>
            NO BAJÉIS EL <span style={{ color: 'var(--color-accent-gold)' }}>TELÓN</span>
          </span>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textAlign: 'center', margin: 0, lineHeight: '1.7' }}>
            &copy; {new Date().getFullYear()} No bajéis el telón · Amae Company.<br />
            Plataforma digital para la difusión de teatro musical amateur y producciones profesionales.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            Hecho con <Heart size={12} style={{ color: 'var(--color-accent-red)', fill: 'var(--color-accent-red)' }} /> para amantes del teatro musical.
          </div>
        </div>
      </footer>

      {/* Modales y Reproductor Global */}
      {selectedShow && (
        <ShowDetailsModal
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          onPlayTrack={handlePlayTrack}
          currentTrack={currentTrack}
        />
      )}

      {currentTrack && playingShow && (
        <AudioPlayer
          track={currentTrack}
          show={playingShow}
          onClose={() => { setCurrentTrack(null); setPlayingShow(null); }}
        />
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .amae-grid, .amateur-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .amateur-img-col { order: 2 !important; }
        }
        .amae-img:hover, .amateur-img:hover {
          transform: scale(1.04);
        }
        .filter-btn {
          transition: all var(--transition-spring) !important;
        }
        .filter-btn:hover {
          transform: translateY(-2px) scale(1.04) !important;
          border-color: var(--color-accent-gold) !important;
          color: white !important;
        }
        .filter-btn:active {
          transform: translateY(1px) scale(0.98) !important;
        }
      `}} />
    </div>
  );
}
