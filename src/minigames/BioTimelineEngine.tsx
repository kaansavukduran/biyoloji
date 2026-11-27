import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { BioTimelineConfig } from '../types/game';

interface Props {
  config: BioTimelineConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

export const BioTimelineEngine: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'ok' | 'wrong'>('idle');

  const round = config.rounds[roundIdx];

  // Deterministic scramble so phases aren't already in order
  const scrambled = useMemo(() => {
    const arr = [...round.steps];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + roundIdx * 3) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.every((s, i) => s.id === round.steps[i].id) && arr.length > 1) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  }, [round, roundIdx]);

  const handlePick = (id: string) => {
    if (status === 'ok' || pickedIds.includes(id)) return;
    AudioManager.playSfx('click');
    const next = [...pickedIds, id];
    setPickedIds(next);
    setStatus('idle');

    if (next.length === round.steps.length) {
      const exact = next.every((val, i) => val === round.steps[i].id);
      if (exact) {
        setStatus('ok');
        AudioManager.playSfx('correct');
      } else {
        setStatus('wrong');
        AudioManager.playSfx('wrong');
        onMiss(round.conceptTag, round.prompt);
      }
    }
  };

  const resetRound = () => {
    AudioManager.playSfx('click');
    setPickedIds([]);
    setStatus('idle');
  };

  const nextRound = () => {
    AudioManager.playSfx('click');
    if (roundIdx + 1 < config.rounds.length) {
      setRoundIdx((i) => i + 1);
      setPickedIds([]);
      setStatus('idle');
    } else {
      AudioManager.playSfx('victory');
      onComplete();
    }
  };

  const findStep = (id: string) => round.steps.find((s) => s.id === id);

  return (
    <section className="comic-panel" aria-label={config.title}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
        <div>
          <span className="ep-code">⏳ ZAMAN ÇARKI • TUR {roundIdx + 1}/{config.rounds.length}</span>
          <h2 style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>{config.title}</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{round.prompt}</p>
        </div>
        <button type="button" className="btn btn-paper btn-sm" onClick={resetRound} disabled={status === 'ok'}>
          <RotateCcw size={14} /> Sırayı Sıfırla
        </button>
      </div>

      {/* Selected Timeline Track */}
      <div
        style={{
          background: 'var(--stage-deep)',
          color: 'var(--paper)',
          border: '3px solid var(--ink)',
          borderRadius: 16,
          padding: '1rem',
          marginBottom: '1rem',
        }}
      >
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FBBF24', marginBottom: '0.6rem' }}>
          BİYOLOJİK ZAMAN ÇİZELGESİ (1’den {round.steps.length}’e Doğru Sırala):
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(145px, 1fr))`, gap: '0.55rem' }}>
          {round.steps.map((_, slotIdx) => {
            const picked = pickedIds[slotIdx] ? findStep(pickedIds[slotIdx]) : undefined;
            const isSlotRight = status !== 'idle' && picked?.id === round.steps[slotIdx].id;
            return (
              <div
                key={slotIdx}
                style={{
                  minHeight: 74,
                  borderRadius: 12,
                  border: `2.5px ${picked ? 'solid' : 'dashed'} ${
                    status === 'ok'
                      ? '#22C55E'
                      : status === 'wrong'
                        ? isSlotRight
                          ? '#22C55E'
                          : '#E11D48'
                        : 'rgba(253,248,236,0.35)'
                  }`,
                  background: picked ? '#163D49' : 'rgba(255,255,255,0.04)',
                  padding: '0.5rem 0.65rem',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#FBBF24', fontWeight: 700 }}>
                  ADIM {slotIdx + 1}
                </div>
                {picked ? (
                  <>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem', marginTop: 2 }}>{picked.label}</div>
                    <div style={{ fontSize: '0.74rem', color: '#CBD5E1' }}>{picked.badge}</div>
                  </>
                ) : (
                  <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: 6 }}>Aşağıdan seç...</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Scrambled Phase Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.6rem' }}>
        {scrambled.map((st) => {
          const used = pickedIds.includes(st.id);
          return (
            <button
              key={st.id}
              type="button"
              className="option-btn"
              disabled={used || status === 'ok'}
              style={{ opacity: used ? 0.42 : 1, flexDirection: 'column', gap: '0.2rem' }}
              onClick={() => handlePick(st.id)}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--terracotta)' }}>
                {st.badge}
              </span>
              <strong style={{ fontSize: '0.96rem' }}>{st.label}</strong>
              <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--ink-soft)' }}>{st.detail}</span>
            </button>
          );
        })}
      </div>

      {status === 'wrong' && (
        <div style={{ marginTop: '0.9rem', padding: '0.75rem 1rem', borderRadius: 12, border: '2.5px solid var(--crimson)', background: 'var(--crimson-pale)', fontWeight: 700, fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <span>❌ Sıralamada hata var! Kırmızı çerçeveli adımlara dikkat edip “Sırayı Sıfırla” ile tekrar diz!</span>
          <button type="button" className="btn btn-crimson btn-sm" onClick={resetRound}>
            Tekrar Dene
          </button>
        </div>
      )}

      {status === 'ok' && (
        <div style={{ marginTop: '0.9rem', padding: '0.85rem 1rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: 'var(--emerald-pale)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, fontWeight: 700, fontSize: '0.92rem', display: 'flex', gap: 6, alignItems: 'flex-start' }}>
            <CheckCircle2 size={20} color="#16A34A" style={{ flexShrink: 0 }} />
            <span>{round.explanation}</span>
          </div>
          <button type="button" className="btn btn-amber" onClick={nextRound}>
            {roundIdx + 1 < config.rounds.length ? 'Sonraki Tur →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};
