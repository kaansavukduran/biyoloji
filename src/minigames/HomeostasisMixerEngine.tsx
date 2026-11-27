import React, { useState } from 'react';
import { CheckCircle2, Sliders } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { HomeostasisMixerConfig } from '../types/game';

interface Props {
  config: HomeostasisMixerConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

export const HomeostasisMixerEngine: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  const [stageIdx, setStageIdx] = useState(0);
  const stage = config.stages[stageIdx];

  const buildInitial = (idx: number) => {
    const map: Record<string, number> = {};
    for (const s of config.stages[idx].sliders) {
      map[s.id] = s.initial;
    }
    return map;
  };

  const [values, setValues] = useState<Record<string, number>>(() => buildInitial(0));
  const [checked, setChecked] = useState<'idle' | 'ok' | 'fail'>('idle');

  const allInTarget = stage.sliders.every((s) => {
    const v = values[s.id] ?? s.initial;
    return v >= s.targetMin && v <= s.targetMax;
  });

  // Compute live biological efficiency (0..100) for SVG curve display
  const efficiency = Math.round(
    (stage.sliders.reduce((acc, s) => {
      const v = values[s.id] ?? s.initial;
      const center = (s.targetMin + s.targetMax) / 2;
      const halfSpan = Math.max(1, (s.targetMax - s.targetMin) / 2);
      const dist = Math.abs(v - center);
      if (dist <= halfSpan) return acc + 1;
      const range = Math.max(1, s.max - s.min);
      return acc + Math.max(0, 1 - (dist - halfSpan) / (range * 0.45));
    }, 0) /
      stage.sliders.length) *
      100
  );

  const handleLock = () => {
    if (allInTarget) {
      setChecked('ok');
      AudioManager.playSfx('correct');
    } else {
      setChecked('fail');
      AudioManager.playSfx('denature');
      onMiss(stage.conceptTag, stage.title);
    }
  };

  const handleNext = () => {
    AudioManager.playSfx('click');
    if (stageIdx + 1 < config.stages.length) {
      const next = stageIdx + 1;
      setStageIdx(next);
      setValues(buildInitial(next));
      setChecked('idle');
    } else {
      AudioManager.playSfx('victory');
      onComplete();
    }
  };

  const primary = stage.sliders[0];
  const primaryVal = values[primary.id] ?? primary.initial;
  const normX = ((primaryVal - primary.min) / Math.max(1, primary.max - primary.min)) * 280 + 40;
  const markerY = 128 - (efficiency / 100) * 92;

  return (
    <section className="comic-panel" aria-label={config.title}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
        <div>
          <span className="ep-code">🎛️ DENGE MİKSERİ • DENEY {stageIdx + 1}/{config.stages.length}</span>
          <h2 style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>{stage.title}</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{stage.scenario}</p>
        </div>
        <span className="ep-unit-chip" style={{ background: allInTarget ? 'var(--emerald-pale)' : 'var(--amber-pale)' }}>
          <Sliders size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          Verim: %{efficiency}
        </span>
      </div>

      <div className="dojo-grid">
        {/* Live SVG Graph Visualizer */}
        <div className="dojo-interactive-box" style={{ background: '#0E2A33', color: '#FDF8EC' }}>
          <svg viewBox="0 0 360 160" width="100%">
            {/* Axes */}
            <line x1="36" y1="132" x2="332" y2="132" stroke="#FDF8EC" strokeWidth="2.5" />
            <line x1="36" y1="22" x2="36" y2="132" stroke="#FDF8EC" strokeWidth="2.5" />
            {/* Optimal Zone Highlight */}
            <rect x="36" y="24" width="296" height="34" fill="rgba(34, 197, 94, 0.16)" />
            <text x="328" y="38" textAnchor="end" fontSize="10" fontWeight="700" fill="#86EFAC">OPTİMUM BÖLGE</text>
            {/* Dynamic Curve */}
            <path
              d={
                stage.graphType === 'plateau'
                  ? 'M40,128 Q120,38 200,38 L320,38'
                  : 'M40,128 Q180,10 320,128'
              }
              fill="none"
              stroke="#FBBF24"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Live Indicator Dot */}
            <circle cx={normX} cy={markerY} r="10" fill={allInTarget ? '#22C55E' : '#E11D48'} stroke="#FDF8EC" strokeWidth="3" />
            <text x="185" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="#CBD5E1">
              {primary.label}: {primaryVal} {primary.unit}
            </text>
          </svg>
          <div style={{ textAlign: 'center', fontWeight: 700, fontSize: '0.88rem', color: allInTarget ? '#86EFAC' : '#FCD34D' }}>
            {allInTarget
              ? '✅ Sistem Optimum Dengede! Şimdi “Dengeyi Kilitle” butonuna bas!'
              : '⚙️ Sürgüleri ayarlayarak verimi optimum bölgeye (%90+) getir!'}
          </div>
        </div>

        {/* Sliders */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.75rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {stage.sliders.map((s) => {
              const val = values[s.id] ?? s.initial;
              const inRange = val >= s.targetMin && val <= s.targetMax;
              return (
                <div key={s.id} className="slider-control">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem' }}>
                    <span>{s.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: inRange ? 'var(--emerald)' : 'var(--terracotta)' }}>
                      {val} {s.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={val}
                    disabled={checked === 'ok'}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, [s.id]: Number(e.target.value) }));
                      setChecked('idle');
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    <span>{s.min} {s.unit}</span>
                    <span>{s.max} {s.unit}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {checked !== 'ok' && (
            <button type="button" className="btn btn-primary btn-lg" onClick={handleLock}>
              🔒 Dengeyi Kilitle ve Test Et!
            </button>
          )}

          {checked === 'fail' && (
            <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid var(--crimson)', background: 'var(--crimson-pale)', fontWeight: 700, fontSize: '0.88rem' }}>
              ⚠️ Henüz optimum değil! İpucu: {stage.hintText}
            </div>
          )}

          {checked === 'ok' && (
            <div style={{ padding: '0.8rem', borderRadius: 12, border: '2.5px solid var(--ink)', background: 'var(--emerald-pale)', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontWeight: 800, color: '#14532D', display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={19} /> {stage.successText}
              </div>
              <button type="button" className="btn btn-amber" onClick={handleNext}>
                {stageIdx + 1 < config.stages.length ? 'Sonraki Deney →' : '⚔️ Boss Savaşına Geç!'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
