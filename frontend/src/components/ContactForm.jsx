import React, { useState } from 'react';
import { Mail, User, BookOpen, Send, Sparkles, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Por favor, rellena todos los campos obligatorios.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: data.message || '¡Tu mensaje ha sido enviado con éxito!'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Algo salió mal. Por favor, inténtalo de nuevo.'
        });
      }
    } catch (err) {
      console.error('Error al enviar mensaje:', err);
      setStatus({
        type: 'error',
        message: 'No pudimos conectar con el servidor. Verifica que el backend esté encendido.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contacto" style={{ padding: '80px 0', position: 'relative' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {/* Título de la Sección */}
        <div style={{ textAlign: 'center', marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{
            color: 'var(--color-accent-gold)',
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            fontWeight: '700',
            letterSpacing: '2px'
          }}>
            ¿Tienes alguna consulta?
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700' }}>
            Ponte en Contacto con Nosotros
          </h2>
          <div style={{ width: '60px', height: '3px', backgroundColor: 'var(--color-accent-red)', margin: '12px auto 0 auto', borderRadius: 'var(--radius-full)' }} />
        </div>

        {/* Panel del Formulario (Glassmorphism) */}
        <div className="glass-panel-red contact-card" style={{ padding: '40px', borderRadius: 'var(--radius-lg)' }}>
          <p style={{
            fontSize: '0.95rem',
            color: 'var(--color-text-secondary)',
            textAlign: 'center',
            marginBottom: '30px'
          }}>
            Escríbenos para consultar sobre licencias de obras, contrataciones de elencos, partituras originales o información general. ¡Estaremos encantados de responderte!
          </p>

          {/* Alertas de Estado */}
          {status.type && (
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                marginBottom: '24px',
                fontSize: '0.9rem',
                backgroundColor: status.type === 'success' ? 'rgba(46, 117, 89, 0.15)' : 'rgba(186, 24, 27, 0.15)',
                border: `1px solid ${status.type === 'success' ? '#2e7559' : 'var(--color-accent-red)'}`,
                color: status.type === 'success' ? '#4ade80' : '#f87171',
                animation: 'fadeIn var(--transition-fast) forwards'
              }}
            >
              {status.type === 'success' ? <Sparkles size={20} /> : <AlertCircle size={20} />}
              <span>{status.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Grid de Nombre y Email */}
            <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* Campo Nombre */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <User size={14} /> Nombre Completo <span style={{ color: 'var(--color-accent-red)' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ej. María García"
                    required
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      transition: 'all var(--transition-fast)'
                    }}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Campo Email */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Mail size={14} /> Correo Electrónico <span style={{ color: 'var(--color-accent-red)' }}>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ejemplo@correo.com"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    transition: 'all var(--transition-fast)'
                  }}
                  className="form-input"
                />
              </div>
            </div>

            {/* Campo Asunto */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BookOpen size={14} /> Asunto de Consulta
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Ej. Interés en licencias de 'Los Miserables'"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  transition: 'all var(--transition-fast)'
                }}
                className="form-input"
              />
            </div>

            {/* Campo Mensaje */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--color-text-secondary)' }}>
                Mensaje <span style={{ color: 'var(--color-accent-red)' }}>*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Escribe aquí los detalles de tu consulta..."
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  resize: 'vertical',
                  transition: 'all var(--transition-fast)'
                }}
                className="form-input"
              />
            </div>

            {/* Botón Enviar */}
            <button
              type="submit"
              disabled={submitting}
              className="btn-gold"
              style={{
                marginTop: '10px',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                padding: '14px',
                opacity: submitting ? 0.7 : 1,
                cursor: submitting ? 'not-allowed' : 'pointer'
              }}
            >
              <Send size={16} />
              <span>{submitting ? 'Enviando Mensaje...' : 'Enviar Mensaje Teatral'}</span>
            </button>

          </form>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .form-input:focus {
          outline: none;
          border-color: var(--color-accent-gold) !important;
          background-color: rgba(255, 255, 255, 0.06) !important;
          box-shadow: 0 0 10px var(--color-accent-gold-glow);
        }
        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr !important;
            gap: 15px !important;
          }
          .contact-card {
            padding: 24px !important;
          }
        }
      `}} />
    </section>
  );
}
