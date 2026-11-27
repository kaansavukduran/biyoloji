import React, { useState } from 'react';
import { CheckCircle2, Dna, Sparkles, XCircle } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { EvolutionSandboxConfig } from '../types/game';

interface Props {
  config: EvolutionSandboxConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const EvolutionSandboxEngine: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  const [scIdx, setScIdx] = useState(0);
  const [generation, setGeneration] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);

  const sc = config.scenarios[scIdx];

  // Calculate live population dot counts across generations 1 -> 2 -> 3
  const livePop = sc.initialPop.map((group) => {
    const count =
      generation === 1
        ? group.count
        : generation === 2
          ? group.survives
            ? Math.min(18, group.count * 2 + 2)
            : Math.max(1, Math.floor(group.count / 3))
          : group.survives
            ? Math.min(24, group.count * 4 + 4)
            : 0;
    return { ...group, liveCount: count };
  });

  const advanceGen = () => {
    if (generation >= 3) return;
    AudioManager.playSfx('enzyme_lock');
    setGeneration((g) => g + 1);
  };

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === sc.correctIndex) {
      AudioManager.playSfx('correct');
    } else {
      AudioManager.playSfx('wrong');
      onMiss(sc.conceptTag, sc.title);
    }
  };

  const handleNext = () => {
    AudioManager.playSfx('click');
    if (scIdx + 1 < config.scenarios.length) {
      setScIdx((i) => i + 1);
      setGeneration(1);
      setSelected(null);
    } else {
      AudioManager.playSfx('victory');
      onComplete();
    }
  };

  return (
    <section className="comic-panel" aria-label={config.title}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
        <div>
          <span className="ep-code">🧬 EVRİM SİMÜLATÖRÜ • SENARYO {scIdx + 1}/{config.scenarios.length}</span>
          <h2 style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>{sc.title}</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{sc.environmentDesc}</p>
        </div>
        <span className="ep-unit-chip" style={{ background: 'var(--amber-pale)' }}>
          <Dna size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Nesil: {generation} / 3
        </span>
      </div>

      {/* Live Multi-Generation Habitat Arena */}
      <div style={{ background: 'var(--stage-deep)', color: '#FDF8EC', border: '3.5px solid var(--ink)', borderRadius: 16, padding: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {livePop.map((g) => (
              <span key={g.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', fontWeight: 700 }}>
                <span style={{ width: 14, height: 14, borderRadius: '50%', background: g.color, border: '2px solid #FDF8EC', display: 'inline-block' }} />
                {g.label}: <strong>{g.liveCount}</strong>
              </span>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-amber btn-sm"
            disabled={generation >= 3}
            onClick={advanceGen}
          >
            <Sparkles size={15} /> {generation >= 3 ? '3. Nesil Tamamlandı!' : `${sc.actionPrompt} (Nesil ${generation + 1})`}
          </button>
        </div>

        {/* Organism population dots */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', minHeight: 86, padding: '0.6rem', background: '#163D49', borderRadius: 12, alignContent: 'center' }}>
          {livePop.flatMap((g) =>
            Array.from({ length: g.liveCount }, (_, idx) => (
              <span
                key={`${g.label}-${idx}`}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: g.color,
                  border: '2.5px solid #102931',
                  display: 'inline-block',
                  animation: 'bio-pop 0.28s ease-out',
                }}
              />
            ))
          )}
        </div>
      </div>

      {generation < 2 ? (
        <div style={{ padding: '0.85rem', borderRadius: 12, border: '2px dashed var(--ink)', background: 'var(--paper-warm)', textAlign: 'center', fontWeight: 700 }}>
          👆 Önce yukarıdaki <strong>“{sc.actionPrompt}”</strong> butonuna basıp nesiller boyunca doğal seçilimi gözlemle!
        </div>
      ) : (
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.02rem', marginBottom: '0.5rem' }}>{sc.question}</div>
          <div className="options-grid">
            {sc.options.map((opt, idx) => {
              let cls = 'option-btn';
              if (selected !== null) {
                if (idx === sc.correctIndex) cls += ' correct';
                else if (idx === selected) cls += ' wrong';
              }
              return (
                <button key={opt} type="button" className={cls} disabled={selected !== null} onClick={() => handleAnswer(idx)}>
                  <span className="option-letter">{LETTERS[idx]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div style={{ marginTop: '0.9rem', padding: '0.85rem 1rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: selected === sc.correctIndex ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, fontWeight: 700, fontSize: '0.92rem', display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                {selected === sc.correctIndex ? <CheckCircle2 size={20} color="#16A34A" /> : <XCircle size={20} color="#E11D48" />}
                <span>{sc.explanation}</span>
              </div>
              <button type="button" className="btn btn-amber" onClick={handleNext}>
                {scIdx + 1 < config.scenarios.length ? 'Sonraki Senaryo →' : '⚔️ Boss Savaşına Geç!'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
