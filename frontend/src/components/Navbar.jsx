import React, { useState, useEffect } from 'react';
import { Menu, X, Play, Music } from 'lucide-react';

export default function Navbar({ activeSection, setActiveSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'espectaculos', label: 'Espectáculos' },
    { id: 'amae-company', label: 'Amae Company' },
    { id: 'teatro-amateur', label: 'Teatro Amateur' },
    { id: 'contacto', label: 'Contacto' },
  ];

  const handleLinkClick = (id) => {
    setActiveSection(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-3 bg-opacity-90 backdrop-blur-md shadow-md border-b' 
        : 'py-5 bg-transparent'
    }`}
    style={{
      backgroundColor: scrolled ? 'var(--color-glass-bg)' : 'transparent',
      borderColor: scrolled ? 'var(--color-glass-border)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo / Brand */}
        <a href="#inicio" onClick={(e) => { e.preventDefault(); handleLinkClick('inicio'); }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            background: 'var(--color-accent-gold)',
            color: 'var(--color-bg-primary)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-gold-neon)'
          }}>
            <Play size={18} fill="currentColor" style={{ marginLeft: '2px' }} />
          </div>
          <div>
            <span style={{ 
              fontFamily: 'var(--font-title)', 
              fontSize: '1.25rem', 
              fontWeight: '700',
              letterSpacing: '1px'
            }}>
              NO BAJÉIS EL <span style={{ color: 'var(--color-accent-gold)' }}>TELÓN</span>
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div style={{ display: 'none', alignItems: 'center', gap: '2.5rem' }} className="desktop-menu-wrapper">
          <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.id); }}
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    letterSpacing: '0.5px',
                    color: activeSection === link.id ? 'var(--color-accent-gold)' : 'var(--color-text-secondary)',
                    borderBottom: `2px solid ${activeSection === link.id ? 'var(--color-accent-gold)' : 'transparent'}`,
                    paddingBottom: '4px',
                    transition: 'all var(--transition-fast)'
                  }}
                  className="nav-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button 
            onClick={() => handleLinkClick('contacto')}
            className="btn-gold" 
            style={{ padding: '0.5rem 1.25rem', fontSize: '0.75rem' }}
          >
            <span>Reservar Info</span>
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            color: 'var(--color-text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4px',
            borderRadius: '4px',
            border: '1px solid var(--color-glass-border)'
          }}
          className="mobile-menu-btn"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div 
          className="glass-panel" 
          style={{
            position: 'absolute',
            top: '100%',
            left: '1.5rem',
            right: '1.5rem',
            marginTop: '0.5rem',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            animation: 'slideUp 0.3s forwards',
            zIndex: 40
          }}
        >
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none' }}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.id); }}
                  style={{
                    display: 'block',
                    padding: '0.5rem 0',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: activeSection === link.id ? 'var(--color-accent-gold)' : 'var(--color-text-primary)',
                    borderLeft: `3px solid ${activeSection === link.id ? 'var(--color-accent-gold)' : 'transparent'}`,
                    paddingLeft: '10px'
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button 
            onClick={() => handleLinkClick('contacto')}
            className="btn-gold"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <span>Contacto / Reservas</span>
          </button>
        </div>
      )}

      {/* CSS Inyectado para ocultar/mostrar elementos de navegación responsivos sin Tailwind */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 769px) {
          .desktop-menu-wrapper {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
        .nav-link:hover {
          color: var(--color-accent-gold) !important;
        }
      `}} />
    </nav>
  );
}
