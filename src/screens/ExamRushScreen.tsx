import React, { useMemo, useState } from 'react';
import { CheckCircle2, Play, Target, XCircle } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { PLAYABLE_EPISODES } from '../data/episodes';
import { useGame } from '../state/GameContext';
import type { OsymQuestion } from '../types/game';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const ExamRushScreen: React.FC = () => {
  const { save, recordExamResult, recordWeakGene, masterWeakGene } = useGame();
  const [started, setStarted] = useState(false);
  const [mode, setMode] = useState<'TYT' | 'AYT' | 'FULL'>('TYT');
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const pool = useMemo(() => {
    const eps =
      mode === 'FULL'
        ? PLAYABLE_EPISODES
        : PLAYABLE_EPISODES.filter((e) => e.season === mode);
    const qs: (OsymQuestion & { episodeId: number })[] = [];
    for (const ep of eps) {
      for (const q of ep.osymQuestions) {
        qs.push({ ...q, episodeId: ep.id });
      }
    }
    return qs.slice(0, mode === 'FULL' ? 19 : mode === 'TYT' ? 6 : 13);
  }, [mode]);

  const startExam = (chosen: 'TYT' | 'AYT' | 'FULL') => {
    AudioManager.playSfx('gong');
    AudioManager.playMusic('boss');
    setMode(chosen);
    setQIdx(0);
    setAnswers({});
    setFinished(false);
    setStarted(true);
  };

  const finishExam = () => {
    let correct = 0;
    let wrong = 0;
    let empty = 0;
    for (const q of pool) {
      const a = answers[q.id];
      if (a === undefined) {
        empty += 1;
      } else if (a === q.correctIndex) {
        correct += 1;
        masterWeakGene(q.conceptTag);
      } else {
        wrong += 1;
        recordWeakGene(q.conceptTag, q.topicLabel, q.episodeId);
      }
    }
    const net = Number((correct - wrong / 4).toFixed(2));
    recordExamResult({
      date: new Date().toLocaleDateString('tr-TR'),
      mode,
      correct,
      wrong,
      empty,
      net,
    });
    AudioManager.playSfx('victory');
    setFinished(true);
  };

  if (!started) {
    const tytCount = PLAYABLE_EPISODES.filter((e) => e.season === 'TYT').reduce((s, e) => s + e.osymQuestions.length, 0);
    const aytCount = PLAYABLE_EPISODES.filter((e) => e.season === 'AYT').reduce((s, e) => s + e.osymQuestions.length, 0);

    return (
      <main className="main-container">
        <section className="comic-panel">
          <span className="ep-code">🎯 YKS BİYOLOJİ DENEME ARENASI (BOSS RUSH)</span>
          <h1 style={{ fontSize: '1.85rem', marginTop: '0.45rem' }}>Gerçek ÖSYM Net Hesaplayıcılı Deneme</h1>
          <p style={{ color: 'var(--ink-soft)', marginTop: '0.4rem', fontSize: '0.95rem' }}>
            Gerçek YKS kuralı geçerlidir: <strong>4 yanlış 1 doğruyu götürür</strong> (`Net = Doğru - Yanlış / 4`)!
            Yeni epizotlar açıldıkça havuz otomatik büyür (hedef: 6 TYT + 13 AYT = 19/19)!
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem', marginTop: '1.15rem' }}>
            <div className="comic-panel warm">
              <h3>🏝️ TYT Biyoloji Denemesi</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', margin: '0.4rem 0 0.85rem' }}>
                6 soruluk TYT Fen Biyoloji simülasyonu (Hazır soru havuzu: {tytCount})
              </p>
              <button type="button" className="btn btn-primary" disabled={tytCount === 0} onClick={() => startExam('TYT')}>
                <Play size={16} /> TYT Denemesini Başlat
              </button>
            </div>

            <div className="comic-panel warm">
              <h3>🗼 AYT Biyoloji Denemesi</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', margin: '0.4rem 0 0.85rem' }}>
                13 soruluk AYT Fen Biyoloji simülasyonu (Hazır soru havuzu: {aytCount})
              </p>
              <button type="button" className="btn btn-amber" disabled={aytCount === 0} onClick={() => startExam('AYT')}>
                <Play size={16} /> {aytCount > 0 ? 'AYT Denemesini Başlat' : 'AYT Sürümünde Açılacak'}
              </button>
            </div>

            <div className="comic-panel warm">
              <h3>👑 Karma YKS Boss Rush</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', margin: '0.4rem 0 0.85rem' }}>
                Hazır olan tüm TYT+AYT havuzundan karma sınav (Toplam: {tytCount + aytCount} soru)
              </p>
              <button type="button" className="btn btn-aqua" disabled={tytCount + aytCount === 0} onClick={() => startExam('FULL')}>
                <Target size={16} /> Karma Denemeye Gir
              </button>
            </div>
          </div>

          {save.examHistory.length > 0 && (
            <div style={{ marginTop: '1.25rem' }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 6 }}>📊 Son Deneme Skorların</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {save.examHistory.slice(0, 5).map((h, i) => (
                  <div key={`${h.date}-${i}`} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0.8rem', borderRadius: 10, border: '2px solid var(--ink)', background: 'var(--paper)' }}>
                    <strong>{h.mode} Denemesi ({h.date})</strong>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                      {h.correct}D / {h.wrong}Y / {h.empty}B → <span style={{ color: 'var(--emerald)' }}>{h.net} NET</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    );
  }

  if (finished) {
    let correct = 0;
    let wrong = 0;
    for (const q of pool) {
      if (answers[q.id] === q.correctIndex) correct += 1;
      else if (answers[q.id] !== undefined) wrong += 1;
    }
    const empty = pool.length - correct - wrong;
    const net = (correct - wrong / 4).toFixed(2);

    return (
      <main className="main-container">
        <section className="comic-panel">
          <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            <span className="ep-code">🏆 DENEME SONUCU ({mode})</span>
            <h1 style={{ fontSize: '2.2rem', color: 'var(--emerald)', marginTop: '0.4rem' }}>{net} NET</h1>
            <p style={{ fontWeight: 700 }}>
              {correct} Doğru • {wrong} Yanlış • {empty} Boş (Toplam {pool.length} Soru)
            </p>
            <button type="button" className="btn btn-amber" style={{ marginTop: '0.9rem' }} onClick={() => setStarted(false)}>
              Yeni Deneme Seç
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {pool.map((q, i) => {
              const chosen = answers[q.id];
              const isOk = chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  style={{
                    padding: '0.8rem 1rem',
                    borderRadius: 12,
                    border: '2px solid var(--ink)',
                    background: isOk ? 'var(--emerald-pale)' : 'var(--crimson-pale)',
                  }}
                >
                  <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
                    {isOk ? <CheckCircle2 size={18} color="#16A34A" /> : <XCircle size={18} color="#E11D48" />}
                    Soru {i + 1} ({q.topicLabel}) — Doğru Cevap: {LETTERS[q.correctIndex]}
                  </div>
                  <p style={{ fontSize: '0.88rem', marginTop: 4 }}>{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  const q = pool[qIdx];

  return (
    <main className="main-container">
      <section className="comic-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span className="ep-code">🎯 {mode} DENEME • SORU {qIdx + 1} / {pool.length}</span>
          <span className="ep-unit-chip">{q.topicLabel}</span>
        </div>

        <p style={{ fontWeight: 700, fontSize: '1.02rem' }}>{q.stem}</p>
        {q.statements && (
          <div style={{ marginTop: '0.65rem', padding: '0.75rem 1rem', background: 'var(--paper-warm)', border: '2px solid var(--ink)', borderRadius: 12, fontWeight: 600 }}>
            {q.statements.map((st) => <div key={st}>{st}</div>)}
          </div>
        )}
        {q.questionEnd && <p style={{ fontWeight: 800, marginTop: '0.65rem' }}>{q.questionEnd}</p>}

        <div className="options-grid">
          {q.options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              className={`option-btn ${answers[q.id] === idx ? 'correct' : ''}`}
              onClick={() => {
                AudioManager.playSfx('click');
                setAnswers((prev) => ({ ...prev, [q.id]: idx }));
              }}
            >
              <span className="option-letter">{LETTERS[idx]}</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.15rem', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-paper" disabled={qIdx === 0} onClick={() => setQIdx((i) => i - 1)}>
            ← Önceki
          </button>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {qIdx + 1 < pool.length ? (
              <button type="button" className="btn btn-primary" onClick={() => setQIdx((i) => i + 1)}>
                Sonraki Soru →
              </button>
            ) : (
              <button type="button" className="btn btn-amber" onClick={finishExam}>
                🏁 Denemeyi Bitir &amp; Neti Hesapla!
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
