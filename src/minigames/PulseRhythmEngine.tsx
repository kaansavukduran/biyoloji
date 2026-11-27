import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Zap } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { PulseRhythmConfig } from '../types/game';

interface Props {
  config: PulseRhythmConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const PulseRhythmEngine: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [phase, setPhase] = useState<'timing' | 'question' | 'result'>('timing');
  const [pos, setPos] = useState(10);
  const [hitQuality, setHitQuality] = useState<'perfect' | 'ok'>('perfect');
  const [selected, setSelected] = useState<number | null>(null);

  const round = config.rounds[roundIdx];

  useEffect(() => {
    if (phase !== 'timing') return;
    let raf = 0;
    let t0: number | null = null;
    const step = (ts: number) => {
      if (t0 === null) t0 = ts;
      const elapsed = (ts - t0) / 1000;
      const wave = (Math.sin(elapsed * round.speed * 2.2) + 1) / 2;
      setPos(8 + wave * 84);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase, round.speed]);

  const handleTrigger = () => {
    if (phase !== 'timing') return;
    const inTarget = pos >= 36 && pos <= 64;
    setHitQuality(inTarget ? 'perfect' : 'ok');
    AudioManager.playSfx(inTarget ? 'atp_overdrive' : 'enzyme_lock');
    setPhase('question');
  };

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === round.correctIndex) {
      AudioManager.playSfx('correct');
    } else {
      AudioManager.playSfx('wrong');
      onMiss(round.conceptTag, round.targetZoneLabel);
    }
    setPhase('result');
  };

  const handleNext = () => {
    AudioManager.playSfx('click');
    if (roundIdx + 1 < config.rounds.length) {
      setRoundIdx((i) => i + 1);
      setPhase('timing');
      setSelected(null);
    } else {
      AudioManager.playSfx('victory');
      onComplete();
    }
  };

  const themeBg =
    config.visualTheme === 'axon'
      ? '#0E2A33'
      : config.visualTheme === 'sarcomere'
        ? '#3B0F1A'
        : config.visualTheme === 'lungs'
          ? '#0C313A'
          : '#123524';

  return (
    <section className="comic-panel" aria-label={config.title}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
        <div>
          <span className="ep-code">⚡ RİTİM &amp; TETİKLEME LABI • TUR {roundIdx + 1}/{config.rounds.length}</span>
          <h2 style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>{config.title}</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{round.prompt}</p>
        </div>
      </div>

      {/* Live Pulse Bar */}
      <div style={{ background: themeBg, color: '#FDF8EC', border: '3.5px solid var(--ink)', borderRadius: 16, padding: '1.1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 800, color: '#FBBF24', marginBottom: '0.6rem' }}>
          <span>HEDEF BÖLGE: {round.targetZoneLabel}</span>
          <span>{phase === 'timing' ? 'YEŞİL BÖLGEDE TETİKLE!' : hitQuality === 'perfect' ? '🌟 KUSURSUZ ZAMANLAMA!' : '⚡ SİNYAL YAKALANDI!'}</span>
        </div>

        <div style={{ position: 'relative', height: 52, background: 'rgba(255,255,255,0.1)', borderRadius: 999, border: '2.5px solid rgba(253,248,236,0.45)', overflow: 'hidden' }}>
          {/* Optimal Green Zone (36% to 64%) */}
          <div style={{ position: 'absolute', left: '36%', width: '28%', top: 0, bottom: 0, background: 'rgba(34, 197, 94, 0.42)', borderLeft: '2.5px solid #4ADE80', borderRight: '2.5px solid #4ADE80' }} />
          {/* Moving Pulse Orb */}
          <div
            style={{
              position: 'absolute',
              left: `calc(${pos}% - 18px)`,
              top: 6,
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: '#FBBF24',
              border: '3px solid #102931',
              display: 'grid',
              placeItems: 'center',
              color: '#102931',
              fontWeight: 900,
              boxShadow: '0 0 0 3px rgba(251,191,36,0.35)',
            }}
          >
            ⚡
          </div>
        </div>

        {phase === 'timing' && (
          <div style={{ textAlign: 'center', marginTop: '0.9rem' }}>
            <button type="button" className="btn btn-amber btn-lg" onClick={handleTrigger}>
              <Zap size={19} fill="#102931" /> SİNYALİ TETİKLE!
            </button>
          </div>
        )}
      </div>

      {(phase === 'question' || phase === 'result') && (
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.02rem', marginBottom: '0.5rem' }}>{round.questionOnHit}</div>
          <div className="options-grid">
            {round.options.map((opt, idx) => {
              let cls = 'option-btn';
              if (selected !== null) {
                if (idx === round.correctIndex) cls += ' correct';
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
        </div>
      )}

      {phase === 'result' && selected !== null && (
        <div style={{ marginTop: '0.9rem', padding: '0.85rem 1rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: selected === round.correctIndex ? 'var(--emerald-pale)' : 'var(--crimson-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, fontWeight: 700, fontSize: '0.92rem', display: 'flex', gap: 6, alignItems: 'flex-start' }}>
            {selected === round.correctIndex ? <CheckCircle2 size={20} color="#16A34A" /> : <XCircle size={20} color="#E11D48" />}
            <span>{round.explanation}</span>
          </div>
          <button type="button" className="btn btn-amber" onClick={handleNext}>
            {roundIdx + 1 < config.rounds.length ? 'Sonraki Sinyal →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};
