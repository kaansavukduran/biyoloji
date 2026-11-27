import React from 'react';
import { BookOpen, Map, Star, Target, Volume2, VolumeX } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { APP_VERSION } from '../config/version';
import { getRankForXp } from '../data/cast';
import { useGame } from '../state/GameContext';
import type { ScreenRoute } from '../types/game';

interface HudBarProps {
  route: ScreenRoute;
  onNavigate: (next: ScreenRoute) => void;
}

export const HudBar: React.FC<HudBarProps> = ({ route, onNavigate }) => {
  const { save, toggleSound } = useGame();
  const rank = getRankForXp(save.xp);
  const totalStars = Object.values(save.completedEpisodes).reduce((s, e) => s + e.stars, 0);

  const go = (next: ScreenRoute) => {
    AudioManager.playSfx('click');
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
            Sıfırdan İnsanlığın Kaderine • YKS Biyoloji
          </div>
        </div>
      </button>

      <div className="hud-stats">
        <span className="hud-chip" title={`Kostüm: ${rank.costume}`}>
          {rank.emoji} {save.playerName} • {rank.title}
        </span>
        <span className="hud-chip amber">
          <Star size={14} fill="#FBBF24" /> {totalStars} DNA
        </span>
        <span className="hud-chip emerald">{save.xp} XP</span>
      </div>

      <nav className="hud-actions" aria-label="Ana Oyun Menüsü">
        <button
          type="button"
          className={`btn btn-sm ${route.name === 'map' ? 'btn-amber' : 'btn-dark'}`}
          onClick={() => go({ name: 'map' })}
        >
          <Map size={15} /> Harita
        </button>
        <button
          type="button"
          className={`btn btn-sm ${route.name === 'notebook' ? 'btn-amber' : 'btn-dark'}`}
          onClick={() => go({ name: 'notebook' })}
        >
          <BookOpen size={15} /> Biyo-Defter
        </button>
        <button
          type="button"
          className={`btn btn-sm ${route.name === 'exam' ? 'btn-amber' : 'btn-dark'}`}
          onClick={() => go({ name: 'exam' })}
        >
          <Target size={15} /> YKS Arena
        </button>
        <button
          type="button"
          className="btn btn-sm btn-dark"
          aria-label={save.soundEnabled ? 'Sesi kapat' : 'Sesi aç'}
          onClick={() => {
            toggleSound();
          }}
        >
          {save.soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>
      </nav>
    </header>
  );
};
