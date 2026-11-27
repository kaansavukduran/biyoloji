import React, { useEffect, useState } from 'react';
import { BookOpen, Play, Sparkles, Target } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { APP_CODENAME, APP_VERSION, RELEASE_NOTES } from '../config/version';
import { CAST } from '../data/cast';
import { PLAYABLE_EPISODES } from '../data/episodes';
import { useGame } from '../state/GameContext';
import type { ScreenRoute } from '../types/game';

interface TitleScreenProps {
  onNavigate: (route: ScreenRoute) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onNavigate }) => {
  const { save, setPlayerName } = useGame();
  const [nameInput, setNameInput] = useState(save.playerName);

  useEffect(() => {
    AudioManager.playMusic('title');
  }, []);

  const completedCount = Object.keys(save.completedEpisodes).length;
  const nextEpisodeId =
    PLAYABLE_EPISODES.find((ep) => !save.completedEpisodes[ep.id])?.id ?? PLAYABLE_EPISODES[0].id;

  const handleStart = () => {
    setPlayerName(nameInput);
    AudioManager.playSfx('gong');
    onNavigate({ name: 'episode', episodeId: nextEpisodeId });
  };

  const featuredCast = [CAST.sensei, CAST.mikrobot, CAST.aylin_atp, CAST.dr_karbon];

  return (
    <main className="main-container">
      <section className="title-hero">
        <div className="hero-art-frame">
          <img
            src="./art/hero_cover.jpg"
            alt="BİYO-KAOS — Öğrenci, Biyoloji Sensei, MİKRO-BOT ve canlı hücre adaları"
          />
          <div className="hero-art-caption">
            <span>
              <strong>Sürüm v{APP_VERSION}:</strong> {APP_CODENAME}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', color: '#FBBF24', fontWeight: 700, whiteSpace: 'nowrap' }}>
              {PLAYABLE_EPISODES.length} / 30 Epizot
            </span>
          </div>
        </div>

        <div className="comic-panel title-card">
          <div>
            <h1 className="game-h1">BİYO-KAOS</h1>
            <div className="game-subtitle">Sıfırdan İnsanlığın Kaderine • 2D YKS Biyoloji</div>
            <p className="hero-pitch">
              Yarınki biyoloji sözlüsünden 0 almamak için başladın — ama kantin tostundaki neon sosla
              bütün insanlığın biyolojik kaderi senin omuzlarına kaldı!{' '}
              <strong>Animasyonlu Sensei Dojo</strong>, <strong>interaktif laboratuvarlar</strong> ve{' '}
              <strong>absürd Boss savaşları</strong> ile TYT &amp; AYT Biyoloji’yi oynarken fark etmeden öğren!
            </p>
          </div>

          <div>
            <label
              htmlFor="player-name-input"
              style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--ink-soft)', display: 'block' }}
            >
              ÖĞRENCİ KAHRAMANIN ADI:
            </label>
            <div className="name-input-row">
              <input
                id="player-name-input"
                type="text"
                className="comic-input"
                value={nameInput}
                maxLength={18}
                onChange={(e) => setNameInput(e.target.value)}
                onBlur={() => setPlayerName(nameInput)}
                placeholder="Adını yaz..."
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.9rem' }}>
              <button
                id="btn-start-adventure"
                type="button"
                className="btn btn-primary btn-lg"
                onClick={handleStart}
              >
                <Play size={20} fill="#102931" />
                {completedCount > 0 ? `Maceraya Devam Et (EP ${String(nextEpisodeId).padStart(2, '0')})` : 'Maceraya Başla! (EP 01)'}
              </button>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem' }}>
                <button
                  id="btn-open-map"
                  type="button"
                  className="btn btn-amber"
                  onClick={() => {
                    setPlayerName(nameInput);
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'map' });
                  }}
                >
                  <Sparkles size={16} /> 30 Epizot Haritası
                </button>
                <button
                  id="btn-open-notebook"
                  type="button"
                  className="btn btn-paper"
                  onClick={() => {
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'notebook' });
                  }}
                >
                  <BookOpen size={16} /> Biyo-Defter
                </button>
              </div>

              <button
                type="button"
                className="btn btn-paper btn-sm"
                onClick={() => {
                  AudioManager.playSfx('click');
                  onNavigate({ name: 'exam' });
                }}
              >
                <Target size={15} /> ÖSYM Hızlı Deneme Arenası
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cast showcase */}
      <section aria-label="Ana Kadro" style={{ marginTop: '1.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>🎭 Kader Ortakların (ve Baş Belan!)</h2>
        <div className="cast-strip" style={{ marginTop: 0 }}>
          {featuredCast.map((member) => (
            <div key={member.id} className="cast-card">
              <div className="cast-thumb">
                {member.imageUrl && <img src={member.imageUrl} alt={member.name} />}
              </div>
              <div>
                <div className="cast-name">{member.name}</div>
                <div className="cast-role">{member.role}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-soft)', marginTop: 3 }}>
                  “{member.tagline}”
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Release Notes / Living Development Tracker */}
      <section className="comic-panel warm" style={{ marginTop: '1.5rem' }} aria-label="Sürüm Notları">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
          🚀 Sürüm Günlüğü — v{RELEASE_NOTES[0].version} ({RELEASE_NOTES[0].title})
        </h2>
        <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink-soft)' }}>
          {RELEASE_NOTES[0].highlights.map((h) => (
            <li key={h} style={{ marginBottom: 3 }}>{h}</li>
          ))}
        </ul>
      </section>
    </main>
  );
};
