import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, X, Music, Disc } from 'lucide-react';

export default function AudioPlayer({ track, show, onClose }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);

  // Cargar canción cuando cambia el track
  useEffect(() => {
    if (audioRef.current && track) {
      audioRef.current.load();
      // Reproducir automáticamente cuando cambia de canción
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log('Autoplay bloqueado por el navegador, esperando interacción:', err));
    }
  }, [track]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.error('Error al reproducir audio:', err));
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeekChange = (e) => {
    if (audioRef.current) {
      const newTime = parseFloat(e.target.value);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      setIsMuted(newVolume === 0);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      const nextMute = !isMuted;
      setIsMuted(nextMute);
      audioRef.current.muted = nextMute;
    }
  };

  // Formatear segundos en formato MM:SS
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Al finalizar la canción, detener reproducción
  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  if (!track || !show) return null;

  return (
    <div 
      className="glass-panel-red floating-player animate-slide-up"
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '24px',
        right: '24px',
        padding: '16px 24px',
        borderRadius: 'var(--radius-lg)',
        zIndex: 80,
        boxShadow: 'var(--shadow-lg), var(--shadow-gold-neon)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '24px'
      }}
    >
      {/* Elemento de Audio Nativo Oculto */}
      <audio
        ref={audioRef}
        src={track.audio_url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      {/* Información del Contenido */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '220px', maxWidth: '30%' }}>
        <div style={{ position: 'relative', width: '48px', height: '48px', flexShrink: 0, borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          <img 
            src={show.image_url} 
            alt={show.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {isPlaying && (
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-accent-gold)'
            }}>
              <Disc size={20} className="disc-spinning" style={{ animation: 'spin 3s linear infinite' }} />
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {track.title}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-accent-gold)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {show.title}
          </span>
        </div>
      </div>

      {/* Controles y Barra de Progreso */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1, maxWidth: '550px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          {/* Botón Play / Pause Principal */}
          <button
            onClick={togglePlay}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-text-primary)',
              color: 'var(--color-bg-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)',
              transition: 'all var(--transition-fast)'
            }}
            className="player-play-btn"
          >
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" style={{ marginLeft: '2px' }} />}
          </button>
        </div>

        {/* Control deslizante de tiempo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', width: '35px', textAlign: 'right' }}>
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeekChange}
            style={{
              flexGrow: 1,
              height: '4px',
              borderRadius: '2px',
              WebkitAppearance: 'none',
              background: `linear-gradient(to right, var(--color-accent-gold) 0%, var(--color-accent-gold) ${duration ? (currentTime / duration) * 100 : 0}%, var(--color-bg-tertiary) ${duration ? (currentTime / duration) * 100 : 0}%, var(--color-bg-tertiary) 100%)`,
              cursor: 'pointer'
            }}
            className="player-slider"
          />
          <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', width: '35px' }}>
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Volumen y Controles adicionales */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '150px', justifyContent: 'flex-end' }} className="player-vol-wrapper">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={toggleMute} style={{ color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center' }}>
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            style={{
              width: '70px',
              height: '4px',
              borderRadius: '2px',
              WebkitAppearance: 'none',
              background: `linear-gradient(to right, var(--color-text-primary) 0%, var(--color-text-primary) ${(isMuted ? 0 : volume) * 100}%, var(--color-bg-tertiary) ${(isMuted ? 0 : volume) * 100}%, var(--color-bg-tertiary) 100%)`,
              cursor: 'pointer'
            }}
            className="player-slider"
          />
        </div>

        {/* Separador */}
        <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--color-glass-border)' }} />

        {/* Botón cerrar reproductor */}
        <button 
          onClick={onClose} 
          style={{ color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', transition: 'color var(--transition-fast)' }}
          className="player-close"
        >
          <X size={20} />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes slideUpPlayer {
          from { opacity: 0; transform: translateY(80px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .floating-player {
          animation: slideUpPlayer 0.6s cubic-bezier(0.34,1.56,0.64,1) both !important;
        }
        .player-play-btn {
          transition: transform var(--transition-spring), background-color var(--transition-fast), color var(--transition-fast) !important;
        }
        .player-play-btn:hover {
          transform: scale(1.15) !important;
          background-color: var(--color-accent-gold) !important;
          color: var(--color-bg-primary) !important;
        }
        .player-play-btn:active {
          transform: scale(0.94) !important;
        }
        .player-close {
          transition: color var(--transition-fast), transform var(--transition-spring) !important;
        }
        .player-close:hover {
          color: var(--color-accent-red) !important;
          transform: scale(1.2) rotate(90deg) !important;
        }
        .player-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--color-text-primary);
          cursor: pointer;
          transition: transform var(--transition-spring), background var(--transition-fast);
        }
        .player-slider::-webkit-slider-thumb:hover {
          transform: scale(1.4);
          background: var(--color-accent-gold);
        }
        @media (max-width: 640px) {
          .floating-player {
            bottom: 12px !important;
            left: 12px !important;
            right: 12px !important;
            padding: 12px 16px !important;
            flex-direction: column !important;
            gap: 12px !important;
          }
          .floating-player > div {
            width: 100% !important;
            max-width: 100% !important;
          }
          .player-vol-wrapper {
            display: none !important;
          }
        }
      `}} />
    </div>
  );
}
