import React, { useState } from 'react';
import { BookOpen, Map, Sliders, Star, Target, Volume2, VolumeX } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { APP_VERSION } from '../config/version';
import { getRankForXp } from '../data/cast';
import { useGame } from '../state/useGame';
import type { ScreenRoute } from '../types/game';

interface HudBarProps {
  route: ScreenRoute;
  onNavigate: (next: ScreenRoute) => void;
}

export const HudBar: React.FC<HudBarProps> = ({ route, onNavigate }) => {
  const { save, toggleSound, setVolumes } = useGame();
  const [audioMenuOpen, setAudioMenuOpen] = useState(false);

  const rank = getRankForXp(save.xp);
  const totalStars = Object.values(save.completedEpisodes).reduce((s, e) => s + e.stars, 0);
  const completedCount = Object.keys(save.completedEpisodes).length;

  const go = (next: ScreenRoute) => {
    AudioManager.playSfx('click');
    setAudioMenuOpen(false);
    onNavigate(next);
  };

  return (
    <header className="hud-bar">
      <button type="button" className="hud-brand" onClick={() => go({ name: 'title' })}>
        <span className="hud-logo-mark" aria-hidden="true">🧬</span>
        <div>
          <div className="hud-title">
            BİYO-KAOS <span className="version-tag">v{APP_VERSION}</span>
          </div>
          <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 600 }}>
            Sıfırdan İnsanlığın Kaderine • {completedCount}/30 Epizot
          </div>
        </div>
      </button>

      <div className="hud-stats">
        <span className="hud-chip" title={`Kostüm: ${rank.costume}`}>
          {rank.emoji} {save.playerName} • {rank.title}
        </span>
        <span className="hud-chip amber">
          <Star size={14} fill="#FBBF24" /> {totalStars}/90 DNA
        </span>
        <span className="hud-chip emerald">{save.xp} XP</span>
      </div>

      <nav className="hud-actions" aria-label="Ana Oyun Menüsü" style={{ position: 'relative' }}>
        <button
          id="nav-map"
          type="button"
          className={`btn btn-sm ${route.name === 'map' ? 'btn-amber' : 'btn-dark'}`}
          onClick={() => go({ name: 'map' })}
        >
          <Map size={15} /> Harita
        </button>
        <button
          id="nav-notebook"
          type="button"
          className={`btn btn-sm ${route.name === 'notebook' ? 'btn-amber' : 'btn-dark'}`}
          onClick={() => go({ name: 'notebook' })}
        >
          <BookOpen size={15} /> Biyo-Defter
        </button>
        <button
          id="nav-exam"
          type="button"
          className={`btn btn-sm ${route.name === 'exam' ? 'btn-amber' : 'btn-dark'}`}
          onClick={() => go({ name: 'exam' })}
        >
          <Target size={15} /> YKS 19/19
        </button>
        <button
          type="button"
          className="btn btn-sm btn-dark"
          aria-label={save.soundEnabled ? 'Sesi kapat' : 'Sesi aç'}
          onClick={() => toggleSound()}
        >
          {save.soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-dark"
          aria-label="Ses ayarları"
          onClick={() => setAudioMenuOpen((o) => !o)}
        >
          <Sliders size={15} />
        </button>

        {audioMenuOpen && (
          <div
            className="comic-panel"
            style={{
              position: 'absolute',
              top: '118%',
              right: 0,
              width: 245,
              zIndex: 60,
              color: 'var(--ink)',
              padding: '0.85rem',
            }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.5rem' }}>
              🎵 Ses &amp; Müzik Ayarları
            </div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: 4 }}>
              Müzik Seviyesi (%{Math.round(save.musicVolume * 100)})
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={save.musicVolume}
                style={{ width: '100%', accentColor: '#16A34A' }}
                onChange={(e) => setVolumes(Number(e.target.value), save.sfxVolume)}
              />
            </label>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700 }}>
              Efekt Seviyesi (%{Math.round(save.sfxVolume * 100)})
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={save.sfxVolume}
                style={{ width: '100%', accentColor: '#F59E0B' }}
                onChange={(e) => setVolumes(save.musicVolume, Number(e.target.value))}
              />
            </label>
          </div>
        )}
      </nav>
    </header>
  );
};
