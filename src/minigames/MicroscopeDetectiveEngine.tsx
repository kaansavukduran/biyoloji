import React, { useState } from 'react';
import { CheckCircle2, Microscope, XCircle } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { MicroscopeDetectiveConfig } from '../types/game';

interface Props {
  config: MicroscopeDetectiveConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const MicroscopeDetectiveEngine: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [solved, setSolved] = useState(0);

  const cur = config.cases[idx];

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === cur.correctIndex) {
      setSolved((s) => s + 1);
      AudioManager.playSfx('correct');
    } else {
      AudioManager.playSfx('wrong');
      onMiss(cur.conceptTag, cur.subjectName);
    }
  };

  const handleNext = () => {
    AudioManager.playSfx('click');
    if (idx + 1 < config.cases.length) {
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
          <span className="ep-code">🔬 MİKROSKOP DEDEKTİFİ • VAKA {idx + 1}/{config.cases.length}</span>
          <h2 style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>{config.title}</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{config.instruction}</p>
        </div>
        <span className="ep-unit-chip">Doğru Teşhis: {solved}/{config.cases.length}</span>
      </div>

      <div className="dojo-grid">
        {/* Microscope specimen stage */}
        <div
          style={{
            background: 'var(--stage-deep)',
            color: 'var(--paper)',
            border: '3px solid var(--ink)',
            borderRadius: 16,
            padding: '1.1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
          }}
        >
          <div
            style={{
              width: 132,
              height: 132,
              borderRadius: '50%',
              background: '#163D49',
              border: '5px solid #22C55E',
              display: 'grid',
              placeItems: 'center',
              fontSize: '4.1rem',
              animation: 'bio-float 2.6s ease-in-out infinite',
            }}
          >
            {cur.visualEmoji}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#FBBF24' }}>
            {cur.subjectName}
          </div>
          <p style={{ fontSize: '0.88rem', textAlign: 'center', color: '#E2E8F0' }}>{cur.clueText}</p>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {cur.clues.map((c) => (
              <div
                key={c}
                style={{
                  background: '#163D49',
                  border: '1.5px solid rgba(253,248,236,0.28)',
                  borderRadius: 9,
                  padding: '0.38rem 0.65rem',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                <Microscope size={13} style={{ marginRight: 6, verticalAlign: 'middle', color: '#4ADE80' }} />
                {c}
              </div>
            ))}
          </div>
        </div>

        {/* Diagnosis panel */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.8rem' }}>
          <div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: '0.7rem' }}>{cur.question}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {cur.options.map((opt, i) => {
                let cls = 'option-btn';
                if (selected !== null) {
                  if (i === cur.correctIndex) cls += ' correct';
                  else if (i === selected) cls += ' wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={selected !== null}
                    onClick={() => handleChoose(i)}
                  >
                    <span className="option-letter">{LETTERS[i]}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {selected !== null && (
            <div
              style={{
                padding: '0.8rem',
                borderRadius: 12,
                border: '2.5px solid var(--ink)',
                background: selected === cur.correctIndex ? 'var(--emerald-pale)' : 'var(--crimson-pale)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start', fontWeight: 700, fontSize: '0.9rem' }}>
                {selected === cur.correctIndex ? (
                  <CheckCircle2 size={20} color="#16A34A" style={{ flexShrink: 0 }} />
                ) : (
                  <XCircle size={20} color="#E11D48" style={{ flexShrink: 0 }} />
                )}
                <span>{selected === cur.correctIndex ? cur.feedbackCorrect : cur.feedbackWrong}</span>
              </div>
              <button type="button" className="btn btn-amber" onClick={handleNext}>
                {idx + 1 < config.cases.length ? 'Sonraki Numune →' : '⚔️ Boss Savaşına Hazırım!'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
