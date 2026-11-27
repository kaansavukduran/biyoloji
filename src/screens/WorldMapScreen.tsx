import React, { useEffect, useState } from 'react';
import { AlertTriangle, Lock, Play, Star, Unlock } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { FULL_CURRICULUM_ROADMAP, getEpisodeById, PLAYABLE_EPISODES } from '../data/episodes';
import { useGame } from '../state/useGame';
import type { ScreenRoute } from '../types/game';

interface WorldMapScreenProps {
  initialSeason?: 'TYT' | 'AYT';
  onNavigate: (route: ScreenRoute) => void;
}

export const WorldMapScreen: React.FC<WorldMapScreenProps> = ({
  initialSeason = 'TYT',
  onNavigate,
}) => {
  const { save, toggleFreeExplore } = useGame();
  const [season, setSeason] = useState<'TYT' | 'AYT'>(initialSeason);

  useEffect(() => {
    AudioManager.playMusic('map');
  }, []);

  const slots = FULL_CURRICULUM_ROADMAP.filter((s) => s.season === season);
  const completedInSeason = slots.filter((s) => Boolean(save.completedEpisodes[s.id])).length;
  const weakGenesPending = Object.values(save.weakGenes).filter((w) => w.misses > w.mastered);

  const isEpisodeUnlocked = (id: number) => {
    if (!getEpisodeById(id)) return false;
    if (save.freeExploreMode || id === 1) return true;
    return Boolean(save.completedEpisodes[id - 1]);
  };

  // Compute node positions for the interactive 2D SVG map path
  const mapNodes = slots.map((slot, i) => {
    const cols = season === 'TYT' ? 6 : 6;
    const row = Math.floor(i / cols);
    const colInRow = i % cols;
    // Serpentine path (left-to-right on even rows, right-to-left on odd rows!)
    const col = row % 2 === 0 ? colInRow : cols - 1 - colInRow;
    const x = 75 + col * 145;
    const y = season === 'TYT' ? 54 + row * 82 : 42 + row * 68;
    return { slot, x, y };
  });

  const svgHeight = season === 'TYT' ? 175 : 225;

  return (
    <main className="main-container">
      <div className="season-tabs">
        <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            id="tab-season-tyt"
            type="button"
            className={`btn ${season === 'TYT' ? 'btn-primary' : 'btn-paper'}`}
            onClick={() => {
              AudioManager.playSfx('click');
              setSeason('TYT');
            }}
          >
            🏝️ SEZON 1: TYT ADASI (9–10. Sınıf • EP 01–12)
          </button>
          <button
            id="tab-season-ayt"
            type="button"
            className={`btn ${season === 'AYT' ? 'btn-amber' : 'btn-paper'}`}
            onClick={() => {
              AudioManager.playSfx('click');
              setSeason('AYT');
            }}
          >
            🗼 SEZON 2: AYT KULESİ (11–12. Sınıf • EP 13–30)
          </button>
        </div>

        <button
          id="btn-free-explore"
          type="button"
          className={`btn btn-sm ${save.freeExploreMode ? 'btn-aqua' : 'btn-paper'}`}
          onClick={() => {
            AudioManager.playSfx('click');
            toggleFreeExplore();
          }}
        >
          {save.freeExploreMode ? <Unlock size={15} /> : <Lock size={15} />}
          Serbest Keşif: {save.freeExploreMode ? 'AÇIK (30/30 Açık)' : 'KAPALI (Kronolojik)'}
        </button>
      </div>

      {/* Mutant Ambush Spaced-Repetition Banner when Weak Genes exist */}
      {weakGenesPending.length > 0 && (
        <div
          style={{
            marginBottom: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: 14,
            border: '3px solid var(--ink)',
            background: 'var(--crimson-pale)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.8rem',
            flexWrap: 'wrap',
            boxShadow: 'var(--shadow-ink-sm)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 700, fontSize: '0.9rem', color: '#881337' }}>
            <AlertTriangle size={20} />
            <span>
              <strong>⚠️ MUTANT PUSU ALARMI!</strong> Zayıf Gen Havuzunda telafi edilmemiş{' '}
              <strong>{weakGenesPending.length} konu</strong> bekliyor!
            </span>
          </div>
          <button
            type="button"
            className="btn btn-crimson btn-sm"
            onClick={() => {
              AudioManager.playSfx('gong');
              onNavigate({ name: 'exam', mode: 'WEAK' });
            }}
          >
            🧬 Zayıf Genleri Temizle!
          </button>
        </div>
      )}

      {/* Interactive 2D Illustrated SVG Journey Map */}
      <section className="comic-panel stage" style={{ marginBottom: '1.15rem', padding: '1rem 1.2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', color: '#FBBF24' }}>
              {season === 'TYT'
                ? '🏝️ TYT ADASI — Temel Biyoloji & Plot Twist 1'
                : '🗼 AYT KULESİ — İnsan Fizyolojisi, DNA, Enerji, Bitki & Büyük Final'}
            </h1>
            <p style={{ fontSize: '0.84rem', color: '#CBD5E1', marginTop: 2 }}>
              Haritadaki açık herhangi bir düğüme tıklayarak doğrudan o epizoda ışınlanabilirsin!
            </p>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', textAlign: 'right' }}>
            <div style={{ color: '#86EFAC', fontWeight: 700 }}>
              Bu Sezon: {completedInSeason} / {slots.length} Tamamlandı
            </div>
            <div style={{ color: '#FCD34D', fontSize: '0.76rem' }}>
              Tüm Müfredat: {PLAYABLE_EPISODES.length} / 30 Epizot Oynanabilir
            </div>
          </div>
        </div>

        <svg
          viewBox={`0 0 880 ${svgHeight}`}
          width="100%"
          style={{
            background: season === 'TYT' ? '#123A42' : '#18283B',
            borderRadius: 14,
            border: '2.5px solid rgba(253,248,236,0.28)',
            display: 'block',
          }}
        >
          {/* Decorative island/tower silhouette */}
          {season === 'TYT' ? (
            <ellipse cx="440" cy="94" rx="400" ry="70" fill="#164E3B" opacity="0.45" />
          ) : (
            <rect x="40" y="14" width="800" height="196" rx="22" fill="#1E3A5F" opacity="0.4" />
          )}

          {/* Connecting journey path */}
          <polyline
            points={mapNodes.map((n) => `${n.x},${n.y}`).join(' ')}
            fill="none"
            stroke="#FBBF24"
            strokeWidth="5"
            strokeDasharray="10 7"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
          />

          {/* Interactive Episode Nodes */}
          {mapNodes.map(({ slot, x, y }) => {
            const unlocked = isEpisodeUnlocked(slot.id);
            const prog = save.completedEpisodes[slot.id];
            const fill = prog
              ? '#22C55E'
              : slot.isPlotTwist
                ? '#E11D48'
                : unlocked
                  ? '#FBBF24'
                  : '#334155';
            return (
              <g
                key={slot.id}
                style={{ cursor: unlocked ? 'pointer' : 'not-allowed' }}
                onClick={() => {
                  if (unlocked) {
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'episode', episodeId: slot.id });
                  }
                }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={slot.isPlotTwist ? 22 : 18}
                  fill={fill}
                  stroke="#FDF8EC"
                  strokeWidth="3"
                />
                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="900"
                  fill={prog || unlocked ? '#102931' : '#94A3B8'}
                >
                  {slot.id}
                </text>
                <text
                  x={x}
                  y={y + 32}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#FDF8EC"
                >
                  {slot.isPlotTwist ? `⚡TWIST ${slot.isPlotTwist}` : `Ü${slot.unitNumber}`}
                </text>
              </g>
            );
          })}
        </svg>
      </section>

      {/* Detailed Episode Cards */}
      <div className="map-grid">
        {slots.map((slot) => {
          const unlocked = isEpisodeUnlocked(slot.id);
          const prog = save.completedEpisodes[slot.id];

          return (
            <article
              key={slot.id}
              className={`episode-card ${unlocked ? 'playable' : 'locked'} ${prog ? 'completed' : ''}`}
            >
              <div>
                <div className="ep-badge-row">
                  <span className="ep-code">{slot.code}</span>
                  <span className="ep-unit-chip">
                    {slot.grade}. Sınıf • Ünite {slot.unitNumber}
                  </span>
                </div>

                <h2 style={{ fontSize: '1.14rem', marginTop: '0.5rem' }}>{slot.absurdTitle}</h2>
                <div style={{ fontSize: '0.83rem', fontWeight: 700, color: 'var(--aqua)', marginTop: 2 }}>
                  {slot.curriculumTitle}
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--ink-soft)', marginTop: 6 }}>
                  Boss: <strong>{slot.bossName}</strong>
                </div>

                {slot.isPlotTwist && (
                  <div
                    style={{
                      marginTop: 6,
                      display: 'inline-block',
                      background: 'var(--crimson-pale)',
                      color: '#881337',
                      border: '1.5px solid var(--crimson)',
                      borderRadius: 7,
                      padding: '0.12rem 0.45rem',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                    }}
                  >
                    ⚡ PLOT TWIST {slot.isPlotTwist}!
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', paddingTop: '0.4rem', borderTop: '2px dashed rgba(16,41,49,0.16)' }}>
                <div style={{ display: 'flex', gap: 3 }}>
                  {[1, 2, 3].map((st) => (
                    <Star
                      key={st}
                      size={18}
                      fill={prog && st <= prog.stars ? '#FBBF24' : '#E2E8F0'}
                      color="#102931"
                    />
                  ))}
                </div>

                <button
                  id={`btn-play-ep-${slot.id}`}
                  type="button"
                  className={`btn btn-sm ${unlocked ? (prog ? 'btn-amber' : 'btn-primary') : 'btn-paper'}`}
                  disabled={!unlocked}
                  onClick={() => {
                    AudioManager.playSfx('click');
                    onNavigate({ name: 'episode', episodeId: slot.id });
                  }}
                >
                  {unlocked ? (
                    <>
                      <Play size={14} fill="#102931" /> {prog ? 'Tekrar Oyna' : 'Başla'}
                    </>
                  ) : (
                    <>
                      <Lock size={14} /> Önceki Bölümü Bitir
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
};
