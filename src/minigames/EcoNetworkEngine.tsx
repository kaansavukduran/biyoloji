import React, { useState } from 'react';
import { CheckCircle2, Network, XCircle } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { EcoNetworkConfig } from '../types/game';

interface Props {
  config: EcoNetworkConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const EcoNetworkEngine: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [repaired, setRepaired] = useState<boolean[]>(() => config.tasks.map(() => false));

  const task = config.tasks[idx];

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === task.correctIndex) {
      AudioManager.playSfx('enzyme_lock');
      setRepaired((prev) => prev.map((v, i) => (i === idx ? true : v)));
    } else {
      AudioManager.playSfx('wrong');
      onMiss(task.conceptTag, task.slotLabel);
    }
  };

  const handleNext = () => {
    AudioManager.playSfx('click');
    if (idx + 1 < config.tasks.length) {
      setIdx((i) => i + 1);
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
          <span className="ep-code">🌐 EKOSİSTEM MÜHENDİSİ • DÜĞÜM {idx + 1}/{config.tasks.length}</span>
          <h2 style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>{config.title}</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{config.instruction}</p>
        </div>
      </div>

      {/* Animated Network Node Pipeline SVG */}
      <div style={{ background: 'var(--stage-deep)', borderRadius: 16, border: '3px solid var(--ink)', padding: '0.9rem', marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#86EFAC', marginBottom: '0.55rem', display: 'flex', alignItems: 'center', gap: 5 }}>
          <Network size={15} /> {config.networkTitle}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {config.tasks.map((t, i) => (
            <React.Fragment key={t.id}>
              <div
                style={{
                  flex: '1 1 130px',
                  padding: '0.5rem 0.65rem',
                  borderRadius: 11,
                  border: `2.5px solid ${i === idx ? '#FBBF24' : repaired[i] ? '#22C55E' : '#475569'}`,
                  background: repaired[i] ? '#14532D' : i === idx ? '#1E5261' : '#0B1F26',
                  color: '#FDF8EC',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                }}
              >
                <div>{repaired[i] ? '✅' : i === idx ? '🔧' : '🔒'} {t.slotLabel}</div>
              </div>
              {i + 1 < config.tasks.length && <span style={{ color: '#FBBF24', fontWeight: 900 }}>➜</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Current Node Repair Task */}
      <div style={{ background: 'var(--paper-warm)', border: '2.5px solid var(--ink)', borderRadius: 14, padding: '0.9rem 1rem', marginBottom: '0.8rem' }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--terracotta)' }}>ARIZALI BAĞLANTI: {task.slotLabel}</div>
        <div style={{ fontWeight: 800, fontSize: '1.02rem', marginTop: 3 }}>{task.clue}</div>
      </div>

      <div className="options-grid">
        {task.options.map((opt, i) => {
          let cls = 'option-btn';
          if (selected !== null) {
            if (i === task.correctIndex) cls += ' correct';
            else if (i === selected) cls += ' wrong';
          }
          return (
            <button key={opt} type="button" className={cls} disabled={selected !== null} onClick={() => handleChoose(i)}>
              <span className="option-letter">{LETTERS[i]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div style={{ marginTop: '0.9rem', padding: '0.85rem 1rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: selected === task.correctIndex ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, fontWeight: 700, fontSize: '0.92rem', display: 'flex', gap: 6, alignItems: 'flex-start' }}>
            {selected === task.correctIndex ? <CheckCircle2 size={20} color="#16A34A" /> : <XCircle size={20} color="#E11D48" />}
            <span>{task.explanation}</span>
          </div>
          <button type="button" className="btn btn-amber" onClick={handleNext}>
            {idx + 1 < config.tasks.length ? 'Sonraki Düğüm →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};
