import React, { useEffect, useState } from 'react';
import { CheckCircle2, Flame, XCircle } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { BioFlowActionConfig } from '../types/game';

interface Props {
  config: BioFlowActionConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

export const BioFlowActionEngine: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  const [idx, setIdx] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const item = config.items[idx];
  const isWaiting = feedback !== null;

  // Smooth animated belt progress for live arcade tension (no unfair insta-fail, just fun belt motion!)
  useEffect(() => {
    if (isWaiting) return;
    let raf = 0;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const pct = Math.min(92, (elapsed / 4500) * 92);
      setProgressPct(pct);
      if (pct < 92) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [idx, isWaiting]);

  const handleRoute = (laneId: string) => {
    if (isWaiting) return;
    const isOk = laneId === item.correctLaneId;
    if (isOk) {
      setStreak((s) => s + 1);
      setCorrectCount((c) => c + 1);
      AudioManager.playSfx('enzyme_lock');
      setFeedback({ ok: true, text: `✅ DOĞRU HAT! ${item.explanation}` });
    } else {
      setStreak(0);
      AudioManager.playSfx('plazmoliz');
      onMiss(item.conceptTag, item.label);
      const rightLane = config.lanes.find((l) => l.id === item.correctLaneId)?.label ?? '';
      setFeedback({
        ok: false,
        text: `❌ Yanlış kapı! Doğrusu: ${rightLane}. ${item.explanation}`,
      });
    }
  };

  const handleNext = () => {
    AudioManager.playSfx('click');
    if (idx + 1 < config.items.length) {
      setIdx((i) => i + 1);
      setProgressPct(0);
      setFeedback(null);
    } else {
      AudioManager.playSfx('victory');
      onComplete();
    }
  };

  return (
    <section className="comic-panel" aria-label={config.title}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
        <div>
          <span className="ep-code">⚡ AKIŞ LABI • PAKET {idx + 1}/{config.items.length}</span>
          <h2 style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>{config.title}</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{config.instruction}</p>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <span className="ep-unit-chip">Skor: {correctCount}/{config.items.length}</span>
          {streak >= 2 && (
            <span className="ep-unit-chip" style={{ background: 'var(--amber-pale)', color: '#9A3412' }}>
              <Flame size={13} style={{ verticalAlign: 'middle' }} /> {streak}x Seri!
            </span>
          )}
        </div>
      </div>

      {/* Animated Conveyor Belt Stage */}
      <div
        style={{
          background: 'var(--stage-deep)',
          color: 'var(--paper)',
          border: '3.5px solid var(--ink)',
          borderRadius: 16,
          padding: '1.1rem',
          marginBottom: '1rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, color: '#94A3B8', marginBottom: '0.6rem' }}>
          <span>{config.themeLabel}</span>
          <span>KAPILARA YAKLAŞIYOR →</span>
        </div>

        <div
          style={{
            position: 'relative',
            height: 86,
            background: '#163D49',
            borderRadius: 12,
            border: '2.5px dashed rgba(253,248,236,0.3)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: `${Math.min(64, progressPct * 0.68)}%`,
              transition: isWaiting ? 'left 0.2s ease' : 'none',
              background: '#FBBF24',
              color: '#102931',
              border: '3px solid #102931',
              borderRadius: 14,
              padding: '0.55rem 0.95rem',
              boxShadow: '4px 4px 0 #061419',
              maxWidth: '82%',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 800, color: '#7C2D12' }}>
              {item.badge}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700 }}>
              {item.label}
            </div>
          </div>
        </div>
      </div>

      {/* Destination Gates / Lanes */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(190px, 1fr))`, gap: '0.7rem' }}>
        {config.lanes.map((lane) => {
          const highlightCorrect = isWaiting && lane.id === item.correctLaneId;
          return (
            <button
              key={lane.id}
              type="button"
              className="btn"
              disabled={isWaiting}
              style={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
                padding: '0.85rem 1rem',
                background: highlightCorrect ? '#BBF7D0' : lane.color,
                color: '#102931',
                minHeight: 82,
              }}
              onClick={() => handleRoute(lane.id)}
            >
              <span style={{ fontSize: '1.02rem', fontWeight: 800 }}>{lane.label}</span>
              <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-body)', fontWeight: 600, opacity: 0.85 }}>
                {lane.sublabel}
              </span>
            </button>
          );
        })}
      </div>

      {feedback && (
        <div
          style={{
            marginTop: '1rem',
            padding: '0.85rem 1rem',
            borderRadius: 12,
            border: '2.5px solid var(--ink)',
            background: feedback.ok ? 'var(--emerald-pale)' : 'var(--crimson-pale)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.8rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, fontWeight: 700, fontSize: '0.92rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            {feedback.ok ? (
              <CheckCircle2 size={20} color="#16A34A" style={{ flexShrink: 0 }} />
            ) : (
              <XCircle size={20} color="#E11D48" style={{ flexShrink: 0 }} />
            )}
            <span>{feedback.text}</span>
          </div>
          <button type="button" className="btn btn-amber" onClick={handleNext}>
            {idx + 1 < config.items.length ? 'Sonraki Paket →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};
