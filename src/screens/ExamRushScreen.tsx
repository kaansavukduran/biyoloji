import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Dna, Play, Target, XCircle } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { PLAYABLE_EPISODES } from '../data/episodes';
import { useGame } from '../state/useGame';
import type { OsymQuestion } from '../types/game';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

type ExamMode = 'TYT' | 'AYT' | 'FULL' | 'WEAK';
type PoolQuestion = OsymQuestion & { episodeId: number; season: 'TYT' | 'AYT'; unitTitle: string };

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildStratifiedExam(mode: ExamMode, weakTags: Set<string>): PoolQuestion[] {
  const all: PoolQuestion[] = [];
  for (const ep of PLAYABLE_EPISODES) {
    for (const q of ep.osymQuestions) {
      all.push({ ...q, episodeId: ep.id, season: ep.season, unitTitle: ep.unitTitle });
    }
  }

  if (mode === 'WEAK') {
    const matched = shuffle(all.filter((q) => weakTags.has(q.conceptTag)));
    return matched.length > 0 ? matched.slice(0, 10) : shuffle(all).slice(0, 6);
  }

  const pickBySeason = (season: 'TYT' | 'AYT', target: number): PoolQuestion[] => {
    const byUnit = new Map<string, PoolQuestion[]>();
    for (const q of all.filter((x) => x.season === season)) {
      const list = byUnit.get(q.unitTitle) ?? [];
      list.push(q);
      byUnit.set(q.unitTitle, list);
    }
    const picked: PoolQuestion[] = [];
    const pickedIds = new Set<string>();
    // First guarantee at least 1 question per unit!
    for (const [, list] of byUnit) {
      const candidate = shuffle(list)[0];
      if (candidate && picked.length < target) {
        picked.push(candidate);
        pickedIds.add(candidate.id);
      }
    }
    // Fill remaining slots randomly from the season pool
    const rest = shuffle(all.filter((x) => x.season === season && !pickedIds.has(x.id)));
    for (const q of rest) {
      if (picked.length >= target) break;
      picked.push(q);
    }
    return picked;
  };

  if (mode === 'TYT') return pickBySeason('TYT', 6);
  if (mode === 'AYT') return pickBySeason('AYT', 13);
  return [...pickBySeason('TYT', 6), ...pickBySeason('AYT', 13)];
}

export const ExamRushScreen: React.FC<{ initialMode?: ExamMode }> = ({ initialMode }) => {
  const { save, recordExamResult, recordWeakGene, masterWeakGene } = useGame();
  const [started, setStarted] = useState(false);
  const [mode, setMode] = useState<ExamMode>(initialMode ?? 'FULL');
  const [pool, setPool] = useState<PoolQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!started || finished) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [started, finished]);

  const startExam = (chosen: ExamMode) => {
    const weakTags = new Set(
      Object.values(save.weakGenes)
        .filter((w) => w.misses > w.mastered)
        .map((w) => w.tag)
    );
    const qs = buildStratifiedExam(chosen, weakTags);
    AudioManager.playSfx('gong');
    AudioManager.playMusic('boss');
    setMode(chosen);
    setPool(qs);
    setQIdx(0);
    setAnswers({});
    setElapsedSec(0);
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

  const fmtTime = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  if (!started) {
    const tytTotal = PLAYABLE_EPISODES.filter((e) => e.season === 'TYT').reduce((s, e) => s + e.osymQuestions.length, 0);
    const aytTotal = PLAYABLE_EPISODES.filter((e) => e.season === 'AYT').reduce((s, e) => s + e.osymQuestions.length, 0);
    const weakCount = Object.values(save.weakGenes).filter((w) => w.misses > w.mastered).length;

    return (
      <main className="main-container">
        <section className="comic-panel">
          <span className="ep-code">🎯 YKS 19/19 DENEME ARENASI (BOSS RUSH)</span>
          <h1 style={{ fontSize: '1.85rem', marginTop: '0.45rem' }}>Gerçek ÖSYM Dağılımlı Biyoloji Denemeleri</h1>
          <p style={{ color: 'var(--ink-soft)', marginTop: '0.4rem', fontSize: '0.95rem' }}>
            Ünite bazlı dengeli soru çekimi + gerçek YKS kuralı (<strong>4 yanlış 1 doğruyu götürür</strong>,
            seçili şıkka tekrar tıklayarak <strong>boş bırakabilirsin</strong>)!
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: '0.85rem', marginTop: '1.15rem' }}>
            <div className="comic-panel warm">
              <h3>🏝️ TYT Biyoloji (6 Soru)</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', margin: '0.4rem 0 0.85rem' }}>
                6 TYT ünitesinin tamamından 1’er soru — gerçek TYT Fen Biyoloji formatı ({tytTotal} soru havuzu)
              </p>
              <button id="btn-exam-tyt" type="button" className="btn btn-primary" onClick={() => startExam('TYT')}>
                <Play size={16} /> TYT 6 Soru Başlat
              </button>
            </div>

            <div className="comic-panel warm">
              <h3>🗼 AYT Biyoloji (13 Soru)</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', margin: '0.4rem 0 0.85rem' }}>
                11 ve 12. sınıf 6 üniteden gerçek AYT dağılımı ({aytTotal} soru havuzu)
              </p>
              <button id="btn-exam-ayt" type="button" className="btn btn-amber" onClick={() => startExam('AYT')}>
                <Play size={16} /> AYT 13 Soru Başlat
              </button>
            </div>

            <div className="comic-panel warm">
              <h3>👑 Full YKS Boss Rush (19 Soru)</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', margin: '0.4rem 0 0.85rem' }}>
                6 TYT + 13 AYT = Tam 19/19 gerçek YKS Biyoloji maratonu ({tytTotal + aytTotal} toplam havuz!)
              </p>
              <button id="btn-exam-full" type="button" className="btn btn-aqua" onClick={() => startExam('FULL')}>
                <Target size={16} /> 19/19 Full YKS!
              </button>
            </div>

            <div className="comic-panel warm">
              <h3>🧬 Zayıf Gen Temizliği</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', margin: '0.4rem 0 0.85rem' }}>
                {weakCount > 0
                  ? `Hata yaptığın ${weakCount} kazanımdan özel telafi testi oluştur!`
                  : 'Şu an açık zayıf gen yok — karışık hızlı tekrar testi açılır!'}
              </p>
              <button id="btn-exam-weak" type="button" className="btn btn-crimson" onClick={() => startExam('WEAK')}>
                <Dna size={16} /> Zayıf Gen Testi
              </button>
            </div>
          </div>

          {save.examHistory.length > 0 && (
            <div style={{ marginTop: '1.25rem' }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 6 }}>📊 Son Deneme Skorların</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {save.examHistory.slice(0, 6).map((h, i) => (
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
            <span className="ep-code">🏆 DENEME SONUCU ({mode}) • SÜRE {fmtTime(elapsedSec)}</span>
            <h1 style={{ fontSize: '2.35rem', color: 'var(--emerald)', marginTop: '0.45rem' }}>
              {net} / {pool.length} NET
            </h1>
            <p style={{ fontWeight: 700 }}>
              {correct} Doğru • {wrong} Yanlış • {empty} Boş
            </p>
            <button type="button" className="btn btn-amber" style={{ marginTop: '0.9rem' }} onClick={() => setStarted(false)}>
              Yeni Deneme Seç
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {pool.map((q, i) => {
              const chosen = answers[q.id];
              const isOk = chosen === q.correctIndex;
              const isEmpty = chosen === undefined;
              return (
                <div
                  key={q.id}
                  style={{
                    padding: '0.8rem 1rem',
                    borderRadius: 12,
                    border: '2px solid var(--ink)',
                    background: isOk ? 'var(--emerald-pale)' : isEmpty ? 'var(--amber-pale)' : 'var(--crimson-pale)',
                  }}
                >
                  <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    {isOk ? <CheckCircle2 size={18} color="#16A34A" /> : <XCircle size={18} color={isEmpty ? '#D97706' : '#E11D48'} />}
                    <span>
                      Soru {i + 1} [{q.season} — {q.topicLabel}] •{' '}
                      {isEmpty ? 'Boş Bırakıldı' : `Senin Cevabın: ${LETTERS[chosen]}`} • Doğru: {LETTERS[q.correctIndex]}
                    </span>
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
          <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
            <span className="ep-unit-chip">{q.season} • {q.topicLabel}</span>
            <span className="ep-unit-chip" style={{ fontFamily: 'var(--font-mono)' }}>
              <Clock size={13} style={{ verticalAlign: 'middle', marginRight: 3 }} /> {fmtTime(elapsedSec)}
            </span>
          </div>
        </div>

        {/* Question quick-jump dots */}
        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
          {pool.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`btn btn-sm ${
                idx === qIdx ? 'btn-amber' : answers[item.id] !== undefined ? 'btn-primary' : 'btn-paper'
              }`}
              style={{ padding: '0.2rem 0.5rem', fontSize: '0.76rem' }}
              onClick={() => setQIdx(idx)}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <p style={{ fontWeight: 700, fontSize: '1.02rem' }}>{q.stem}</p>
        {q.statements && (
          <div style={{ marginTop: '0.65rem', padding: '0.75rem 1rem', background: 'var(--paper-warm)', border: '2px solid var(--ink)', borderRadius: 12, fontWeight: 600 }}>
            {q.statements.map((st) => <div key={st}>{st}</div>)}
          </div>
        )}
        {q.questionEnd && <p style={{ fontWeight: 800, marginTop: '0.65rem' }}>{q.questionEnd}</p>}

        <div className="options-grid">
          {q.options.map((opt, idx) => {
            const isPicked = answers[q.id] === idx;
            return (
              <button
                key={opt}
                type="button"
                className={`option-btn ${isPicked ? 'correct' : ''}`}
                onClick={() => {
                  AudioManager.playSfx('click');
                  setAnswers((prev) => {
                    const copy = { ...prev };
                    if (copy[q.id] === idx) delete copy[q.id]; // Toggle off to leave blank!
                    else copy[q.id] = idx;
                    return copy;
                  });
                }}
              >
                <span className="option-letter">{LETTERS[idx]}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.15rem', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-paper" disabled={qIdx === 0} onClick={() => setQIdx((i) => i - 1)}>
            ← Önceki
          </button>
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
            İpucu: Seçili şıkka tekrar tıklayarak boş bırakabilirsin.
          </span>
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
