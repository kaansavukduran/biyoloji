import React, { useState } from 'react';
import { Award, CheckCircle2, Star, XCircle } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { OsymQuestion } from '../types/game';

interface OsymArenaEngineProps {
  episodeCode: string;
  questions: OsymQuestion[];
  onRecordMiss: (tag: string, label: string) => void;
  onRecordMaster: (tag: string) => void;
  onComplete: (stars: number, scorePct: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const OsymArenaEngine: React.FC<OsymArenaEngineProps> = ({
  episodeCode,
  questions,
  onRecordMiss,
  onRecordMaster,
  onComplete,
}) => {
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[qIdx];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correctIndex) {
      setCorrectCount((c) => c + 1);
      AudioManager.playSfx('correct');
      onRecordMaster(q.conceptTag);
    } else {
      AudioManager.playSfx('wrong');
      onRecordMiss(q.conceptTag, q.topicLabel);
    }
  };

  const handleNext = () => {
    AudioManager.playSfx('click');
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      AudioManager.playSfx('star');
    }
  };

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100);
    const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;
    return (
      <section className="comic-panel" style={{ textAlign: 'center', padding: '2rem 1.25rem' }}>
        <span className="ep-code">🎯 ÖSYM KAPSÜL ARENASI TAMAMLANDI</span>
        <h2 style={{ fontSize: '1.9rem', marginTop: '0.6rem' }}>
          {stars === 3 ? '🏆 EFSANE! 3 ALTIN DNA!' : stars === 2 ? '🧬 HARİKA! 2 ALTIN DNA!' : '🌱 TAMAMLANDI! 1 ALTIN DNA'}
        </h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', margin: '1rem 0' }}>
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              size={44}
              fill={s <= stars ? '#FBBF24' : '#E2E8F0'}
              color="#102931"
              strokeWidth={2.4}
            />
          ))}
        </div>
        <p style={{ fontSize: '1.05rem', fontWeight: 700 }}>
          {episodeCode} Skorun: <strong>{correctCount} / {questions.length}</strong> (%{pct})
        </p>
        <p style={{ color: 'var(--ink-soft)', marginTop: '0.35rem', fontSize: '0.92rem' }}>
          Bu bölümün özet kartı <strong>Biyo-Defter</strong>’ine otomatik kaydedildi!
        </p>
        <button
          type="button"
          className="btn btn-primary btn-lg"
          style={{ marginTop: '1.25rem' }}
          onClick={() => onComplete(stars, pct)}
        >
          <Award size={20} /> Epizodu Tamamla & Devam Et!
        </button>
      </section>
    );
  }

  return (
    <section className="comic-panel" aria-label="ÖSYM Kapsül Arenası">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        <span className="ep-code">🎯 ÖSYM KAPSÜLÜ • SORU {qIdx + 1} / {questions.length}</span>
        <span className="ep-unit-chip">
          {q.topicLabel} • {q.difficulty === 'osym' ? '🔥 ÖSYM Düzeyi' : q.difficulty === 'orta' ? '⚡ Orta' : '🌱 Temel'}
        </span>
      </div>

      <p style={{ fontWeight: 700, fontSize: '1.02rem' }}>{q.stem}</p>

      {q.statements && q.statements.length > 0 && (
        <div
          style={{
            marginTop: '0.7rem',
            padding: '0.75rem 1rem',
            background: 'var(--paper-warm)',
            border: '2px solid var(--ink)',
            borderRadius: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
            fontWeight: 600,
          }}
        >
          {q.statements.map((st) => (
            <div key={st}>{st}</div>
          ))}
        </div>
      )}

      {q.questionEnd && (
        <p style={{ fontWeight: 800, marginTop: '0.7rem', fontSize: '0.98rem' }}>{q.questionEnd}</p>
      )}

      <div className="options-grid">
        {q.options.map((opt, idx) => {
          let cls = 'option-btn';
          if (selected !== null) {
            if (idx === q.correctIndex) cls += ' correct';
            else if (idx === selected) cls += ' wrong';
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls}
              disabled={selected !== null}
              onClick={() => handleSelect(idx)}
            >
              <span className="option-letter">{LETTERS[idx]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div
          style={{
            marginTop: '1rem',
            padding: '0.85rem 1rem',
            borderRadius: 12,
            border: '2.5px solid #102931',
            background: selected === q.correctIndex ? '#DCFCE7' : '#FFE4E6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, fontWeight: 600, fontSize: '0.92rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            {selected === q.correctIndex ? (
              <CheckCircle2 size={20} color="#16A34A" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <XCircle size={20} color="#E11D48" style={{ flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{q.explanation}</span>
          </div>
          <button type="button" className="btn btn-amber" onClick={handleNext}>
            {qIdx + 1 < questions.length ? 'Sonraki Soru →' : 'Sonucu Gör 🏆'}
          </button>
        </div>
      )}
    </section>
  );
};
