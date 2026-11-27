import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { getEpisodeById, PLAYABLE_EPISODES } from '../data/episodes';
import { BossBattleEngine } from '../engine/BossBattleEngine';
import { DojoEngine } from '../engine/DojoEngine';
import { OsymArenaEngine } from '../engine/OsymArenaEngine';
import { StoryCutsceneEngine } from '../engine/StoryCutsceneEngine';
import { MiniGameDispatcher } from '../minigames/MiniGameDispatcher';
import { useGame } from '../state/GameContext';
import type { BossAttack, ScreenRoute } from '../types/game';

type Phase = 'intro' | 'dojo' | 'lab' | 'boss' | 'osym' | 'outro';

const PHASE_STEPS: { id: Phase; label: string }[] = [
  { id: 'intro', label: '1. Hikâye' },
  { id: 'dojo', label: '2. Sensei Dojo' },
  { id: 'lab', label: '3. Laboratuvar' },
  { id: 'boss', label: '4. Boss Savaşı' },
  { id: 'osym', label: '5. ÖSYM Arenası' },
  { id: 'outro', label: '6. Kapanış' },
];

interface EpisodeRunnerProps {
  episodeId: number;
  onNavigate: (route: ScreenRoute) => void;
}

export const EpisodeRunner: React.FC<EpisodeRunnerProps> = ({ episodeId, onNavigate }) => {
  const { save, recordWeakGene, masterWeakGene, completeEpisode } = useGame();
  const episode = getEpisodeById(episodeId);

  const [phase, setPhase] = useState<Phase>('intro');
  const [maxReachedIdx, setMaxReachedIdx] = useState(0);

  // Build adaptive attacks for EP 30 OMEGA MİKRO-BOT from player's actual WeakGenePool!
  const adaptiveAttacks = useMemo<BossAttack[]>(() => {
    if (!episode?.boss.isAdaptiveFinal) return [];
    const weakest = Object.values(save.weakGenes)
      .sort((a, b) => b.misses - a.misses)
      .slice(0, 3);
    const pulled: BossAttack[] = [];
    for (const wg of weakest) {
      const srcEp = PLAYABLE_EPISODES.find((e) => e.id === wg.episodeId);
      const match = srcEp?.boss.attacks.find((a) => a.conceptTag === wg.tag) ?? srcEp?.boss.attacks[0];
      if (match && !pulled.some((p) => p.id === `adapt_${match.id}`)) {
        pulled.push({
          ...match,
          id: `adapt_${match.id}`,
          attackName: `🧬 ADAPTİF MUTASYON (Zayıf Genin: ${wg.label})`,
          bossLine: `Biiip! Epizot ${wg.episodeId}’deki zayıflığından evrimleştim! ${match.bossLine}`,
          visualEffect: 'omega',
        });
      }
    }
    return pulled;
  }, [episode, save.weakGenes]);

  useEffect(() => {
    if (phase === 'dojo') AudioManager.playMusic('dojo');
    else if (phase === 'lab') AudioManager.playMusic('lab');
    else if (phase === 'intro' || phase === 'outro') AudioManager.playMusic('map');
    else if (phase === 'osym') AudioManager.playMusic('dojo');
  }, [phase]);

  if (!episode) {
    return (
      <main className="main-container">
        <div className="comic-panel" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2>Bu Epizot Henüz İnşa Ediliyor!</h2>
          <button
            type="button"
            className="btn btn-amber"
            style={{ marginTop: '1rem' }}
            onClick={() => onNavigate({ name: 'map' })}
          >
            Haritaya Dön
          </button>
        </div>
      </main>
    );
  }

  const advanceTo = (next: Phase) => {
    const idx = PHASE_STEPS.findIndex((p) => p.id === next);
    setMaxReachedIdx((m) => Math.max(m, idx));
    setPhase(next);
  };

  const currentIdx = PHASE_STEPS.findIndex((p) => p.id === phase);

  return (
    <main className="main-container">
      <div className="ep-stepper">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-paper btn-sm"
            onClick={() => {
              AudioManager.playSfx('click');
              onNavigate({ name: 'map', season: episode.season });
            }}
          >
            <ArrowLeft size={15} /> Harita
          </button>
          <span className="ep-code">{episode.code}</span>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
            {episode.absurdTitle}
          </strong>
        </div>

        <div className="stepper-pills">
          {PHASE_STEPS.map((st, idx) => {
            const isCurrent = idx === currentIdx;
            const isDone = idx < currentIdx;
            const clickable = idx <= maxReachedIdx || save.freeExploreMode;
            return (
              <button
                key={st.id}
                type="button"
                className={`step-pill ${isCurrent ? 'active' : isDone ? 'done' : ''}`}
                disabled={!clickable}
                style={{ cursor: clickable ? 'pointer' : 'default' }}
                onClick={() => {
                  if (clickable) {
                    AudioManager.playSfx('click');
                    setPhase(st.id);
                  }
                }}
              >
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {phase === 'intro' && (
        <StoryCutsceneEngine
          key={`intro-${episode.id}`}
          lines={episode.storyIntro}
          playerName={save.playerName}
          badgeText={`${episode.code} • ${episode.unitTitle.toUpperCase()}`}
          onComplete={() => advanceTo('dojo')}
        />
      )}

      {phase === 'dojo' && (
        <DojoEngine
          key={`dojo-${episode.id}`}
          cards={episode.dojoCards}
          episodeTitle={`${episode.code} — ${episode.curriculumTitle}`}
          onComplete={() => advanceTo('lab')}
        />
      )}

      {phase === 'lab' && (
        <MiniGameDispatcher
          key={`lab-${episode.id}`}
          config={episode.miniGame}
          onMiss={(tag, label) => recordWeakGene(tag, label, episode.id)}
          onComplete={() => advanceTo('boss')}
        />
      )}

      {phase === 'boss' && (
        <BossBattleEngine
          key={`boss-${episode.id}`}
          boss={episode.boss}
          playerName={save.playerName}
          adaptiveAttacks={adaptiveAttacks}
          onRecordMiss={(tag, label) => recordWeakGene(tag, label, episode.id)}
          onRecordMaster={(tag) => masterWeakGene(tag)}
          onVictory={() => advanceTo('osym')}
        />
      )}

      {phase === 'osym' && (
        <OsymArenaEngine
          key={`osym-${episode.id}`}
          episodeCode={episode.code}
          questions={episode.osymQuestions}
          onRecordMiss={(tag, label) => recordWeakGene(tag, label, episode.id)}
          onRecordMaster={(tag) => masterWeakGene(tag)}
          onComplete={(stars, scorePct) => {
            completeEpisode(episode.id, stars, scorePct, episode.allyUnlocked);
            advanceTo('outro');
          }}
        />
      )}

      {phase === 'outro' && (
        <StoryCutsceneEngine
          key={`outro-${episode.id}`}
          lines={episode.storyOutro}
          playerName={save.playerName}
          badgeText={`${episode.code} TAMAMLANDI!`}
          onComplete={() => {
            const nextEp = getEpisodeById(episode.id + 1);
            if (nextEp) {
              onNavigate({ name: 'episode', episodeId: nextEp.id });
            } else {
              onNavigate({ name: 'map', season: episode.season });
            }
          }}
        />
      )}
    </main>
  );
};
