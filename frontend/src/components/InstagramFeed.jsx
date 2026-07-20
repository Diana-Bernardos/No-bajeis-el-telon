import React, { useState, useEffect } from 'react';
import { Heart, Link2, Plus, X, Image as ImageIcon, Send, Sparkles } from 'lucide-react';

export default function InstagramFeed({ section = 'general', title = 'Comunidad en Instagram' }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUploadForm, setShowUploadForm] = useState(false);
  
  // Datos del formulario de subida
  const [newPost, setNewPost] = useState({
    post_url: '',
    image_url: '',
    caption: ''
  });
  const [formStatus, setFormStatus] = useState({ type: null, message: '' });

  // Cargar feeds de Instagram desde la API
  const fetchPosts = () => {
    setLoading(true);
    fetch(`http://localhost:5000/api/instagram?section=${section}`)
      .then(res => {
        if (!res.ok) throw new Error('Error al conectar con la API de Instagram');
        return res.json();
      })
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error al cargar instagram feeds:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, [section]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPost(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!newPost.post_url || !newPost.image_url) {
      setFormStatus({ type: 'error', message: 'La URL del post y la imagen son obligatorias.' });
      return;
    }

    setFormStatus({ type: null, message: '' });

    try {
      const response = await fetch('http://localhost:5000/api/instagram', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...newPost,
          section
        })
      });

      const data = await response.json();

      if (response.ok) {
        setFormStatus({ type: 'success', message: '¡Feed de Instagram subido con éxito!' });
        setNewPost({ post_url: '', image_url: '', caption: '' });
        // Recargar la lista de publicaciones
        fetchPosts();
        // Ocultar formulario tras breve retardo
        setTimeout(() => {
          setShowUploadForm(false);
          setFormStatus({ type: null, message: '' });
        }, 1500);
      } else {
        setFormStatus({ type: 'error', message: data.error || 'Ocurrió un error al subir el feed.' });
      }
    } catch (err) {
      console.error('Error al subir feed:', err);
      setFormStatus({ type: 'error', message: 'Error al conectar con el servidor.' });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
      {/* Cabecera del Feed */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ 
          fontSize: '1.1rem', 
          textTransform: 'uppercase', 
          color: 'var(--color-accent-gold)', 
          fontFamily: 'var(--font-body)',
          fontWeight: '700',
          letterSpacing: '1px',
          margin: 0
        }}>
          {title}
        </h4>
        
        {/* Botón para abrir formulario de subida */}
        <button
          onClick={() => setShowUploadForm(!showUploadForm)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.75rem',
            padding: '6px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--color-accent-gold)',
            color: 'var(--color-accent-gold)',
            background: showUploadForm ? 'rgba(214, 175, 55, 0.1)' : 'transparent',
            transition: 'all var(--transition-fast)'
          }}
          className="add-feed-btn"
        >
          {showUploadForm ? <X size={14} /> : <Plus size={14} />}
          <span>{showUploadForm ? 'Cerrar' : 'Subir Feed'}</span>
        </button>
      </div>

      {/* Formulario de Subida Dinámica de Instagram (Desplegable) */}
      {showUploadForm && (
        <div 
          className="glass-panel" 
          style={{ 
            padding: '20px', 
            borderRadius: 'var(--radius-md)', 
            border: '1px solid var(--color-glass-border-red)',
            animation: 'slideUp 0.3s forwards'
          }}
        >
          <h5 style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={14} style={{ color: 'var(--color-accent-gold)' }} /> Subir Publicación de Instagram
          </h5>
          
          {formStatus.message && (
            <div style={{
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8rem',
              marginBottom: '14px',
              backgroundColor: formStatus.type === 'success' ? 'rgba(46, 117, 89, 0.15)' : 'rgba(186, 24, 27, 0.15)',
              border: `1px solid ${formStatus.type === 'success' ? '#2e7559' : 'var(--color-accent-red)'}`,
              color: formStatus.type === 'success' ? '#4ade80' : '#f87171'
            }}>
              {formStatus.message}
            </div>
          )}

          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }} className="upload-form-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>URL del Post en Instagram</label>
                <input
                  type="url"
                  name="post_url"
                  value={newPost.post_url}
                  onChange={handleInputChange}
                  placeholder="https://www.instagram.com/p/..."
                  required
                  style={{
                    padding: '8px 12px',
                    fontSize: '0.8rem',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'white'
                  }}
                  className="feed-input"
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>URL de la Imagen de Portada</label>
                <input
                  type="url"
                  name="image_url"
                  value={newPost.image_url}
                  onChange={handleInputChange}
                  placeholder="Ej. de Unsplash o enlace de imagen"
                  required
                  style={{
                    padding: '8px 12px',
                    fontSize: '0.8rem',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'white'
                  }}
                  className="feed-input"
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Pie de Foto / Comentario (Opcional)</label>
              <textarea
                name="caption"
                value={newPost.caption}
                onChange={handleInputChange}
                rows={2}
                placeholder="Escribe el texto de tu publicación..."
                style={{
                  padding: '8px 12px',
                  fontSize: '0.8rem',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'white',
                  resize: 'none'
                }}
                className="feed-input"
              />
            </div>

            <button
              type="submit"
              className="btn-gold"
              style={{
                alignSelf: 'flex-end',
                padding: '6px 16px',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Send size={12} />
              <span>Publicar Feed</span>
            </button>
          </form>
        </div>
      )}

      {/* Grid de Feeds de Instagram */}
      {loading ? (
        <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          Cargando feed de Instagram...
        </div>
      ) : posts.length === 0 ? (
        <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          No hay publicaciones de Instagram en esta sección. ¡Sube la primera!
        </div>
      ) : (
        <div className="instagram-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px' }}>
          {posts.map(post => (
            <a 
              key={post.id} 
              href={post.post_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="instagram-card-link"
              style={{ display: 'block', borderRadius: 'var(--radius-md)', overflow: 'hidden', position: 'relative' }}
            >
              <div 
                className="instagram-card" 
                style={{ 
                  height: '240px', 
                  background: `url(${post.image_url})`, 
                  backgroundSize: 'cover', 
                  backgroundPosition: 'center',
                  transition: 'transform var(--transition-normal)'
                }}
              >
                {/* Cabecera del post (Usuario) */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  padding: '8px 12px',
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  zIndex: 2
                }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: 'var(--color-accent-gold)',
                    fontSize: '0.6rem',
                    fontWeight: '700',
                    color: 'var(--color-bg-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {post.username.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ fontSize: '0.65rem', fontWeight: '600', color: 'white', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
                    @{post.username}
                  </span>
                </div>

                {/* Capa Overlay en Hover (Likes y Enlace) */}
                <div 
                  className="instagram-overlay"
                  style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(13, 11, 13, 0.85)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    opacity: 0,
                    padding: '16px',
                    textAlign: 'center',
                    transition: 'all var(--transition-fast)',
                    zIndex: 3
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-accent-red)' }}>
                    <Heart size={16} fill="currentColor" />
                    <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'white' }}>{post.likes}</span>
                  </div>
                  
                  <p style={{
                    fontSize: '0.7rem',
                    color: 'var(--color-text-secondary)',
                    lineHeight: '1.4',
                    margin: 0,
                    display: '-webkit-box',
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {post.caption}
                  </p>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.65rem',
                    color: 'var(--color-accent-gold)',
                    fontWeight: '700',
                    textTransform: 'uppercase'
                  }}>
                    <Link2 size={12} />
                    <span>Ver en Instagram</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .add-feed-btn {
          transition: all var(--transition-spring) !important;
        }
        .add-feed-btn:hover {
          color: var(--color-bg-primary) !important;
          border-color: var(--color-accent-gold) !important;
          background-color: var(--color-accent-gold) !important;
          transform: scale(1.06) !important;
        }
        .feed-input {
          transition: border-color var(--transition-fast), background-color var(--transition-fast), box-shadow var(--transition-fast) !important;
        }
        .feed-input:focus {
          outline: none;
          border-color: var(--color-accent-gold) !important;
          background-color: rgba(255,255,255,0.06) !important;
          box-shadow: 0 0 12px var(--color-accent-gold-glow) !important;
        }
        .instagram-card-link {
          transition: transform var(--transition-spring) !important;
        }
        .instagram-card-link:hover {
          transform: scale(1.04) translateY(-4px) !important;
        }
        .instagram-card {
          transition: transform var(--transition-slow) !important;
        }
        .instagram-overlay {
          transition: opacity var(--transition-normal), backdrop-filter var(--transition-normal) !important;
        }
        .instagram-card-link:hover .instagram-overlay {
          opacity: 1 !important;
        }
        @media (max-width: 500px) {
          .upload-form-grid {
            grid-template-columns: 1fr !important;
          }
          .instagram-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 10px !important;
          }
        }
      `}} />
    </div>
  );
}
