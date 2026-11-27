import React, { useEffect, useState } from 'react';
import { Lock, Play, Star, Unlock } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { FULL_CURRICULUM_ROADMAP, getEpisodeById, PLAYABLE_EPISODES } from '../data/episodes';
import { useGame } from '../state/GameContext';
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
  const playableInSeason = slots.filter((s) => Boolean(getEpisodeById(s.id))).length;

  const isEpisodeUnlocked = (id: number) => {
    if (!getEpisodeById(id)) return false;
    if (save.freeExploreMode || id === 1) return true;
    return Boolean(save.completedEpisodes[id - 1]);
  };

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
          Serbest Keşif: {save.freeExploreMode ? 'AÇIK' : 'KAPALI'}
        </button>
      </div>

      {/* Season Banner */}
      <section className="comic-panel stage" style={{ marginBottom: '1.15rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', color: '#FBBF24' }}>
            {season === 'TYT'
              ? '🏝️ TYT ADASI — Temel Biyoloji & İlk Büyük İfşa'
              : '🗼 AYT KULESİ — İnsan Fizyolojisi, DNA, Enerji & Büyük Final'}
          </h1>
          <p style={{ fontSize: '0.9rem', color: '#CBD5E1', marginTop: 4 }}>
            {season === 'TYT'
              ? '9 ve 10. sınıfın 6 ünitesi kronolojik sırada! Her ünitenin sonunda efsane bir Ünite Boss’u bekliyor.'
              : '11 ve 12. sınıfın 6 dev ünitesi! İnsan bedenine Biyo-Dalış yap, DNA’yı kurtar ve OMEGA MİKRO-BOT’la yüzleş!'}
          </p>
        </div>
        <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.86rem' }}>
          <div style={{ color: '#86EFAC', fontWeight: 700 }}>
            Tamamlanan: {completedInSeason} / {slots.length}
          </div>
          <div style={{ color: '#FCD34D', fontSize: '0.78rem' }}>
            Bu sürümde oynanabilir: {playableInSeason} / {slots.length} (Toplam {PLAYABLE_EPISODES.length}/30)
          </div>
        </div>
      </section>

      <div className="map-grid">
        {slots.map((slot) => {
          const playable = Boolean(getEpisodeById(slot.id));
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

                <h2 style={{ fontSize: '1.16rem', marginTop: '0.55rem' }}>{slot.absurdTitle}</h2>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--aqua)', marginTop: 2 }}>
                  {slot.curriculumTitle}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginTop: 6 }}>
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

                {playable ? (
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
                ) : (
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                    🛠️ Sonraki Sürümde!
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
};
