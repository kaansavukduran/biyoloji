import React, { useState } from 'react';
import { AlertTriangle, BookOpen, Download, RotateCcw, Trophy } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { ACHIEVEMENTS } from '../data/cast';
import { PLAYABLE_EPISODES } from '../data/episodes';
import { useGame } from '../state/GameContext';
import { DojoDiagram } from '../visuals/DojoDiagrams';

export const BioNotebookScreen: React.FC = () => {
  const { save, exportSaveJson, resetSave } = useGame();
  const [selectedEpId, setSelectedEpId] = useState<number>(PLAYABLE_EPISODES[0].id);
  const [tab, setTab] = useState<'notes' | 'weak' | 'badges'>('notes');
  const [copied, setCopied] = useState(false);

  const selectedEp = PLAYABLE_EPISODES.find((e) => e.id === selectedEpId) ?? PLAYABLE_EPISODES[0];
  const weakList = Object.values(save.weakGenes).sort((a, b) => b.misses - a.misses);

  const handleCopySave = () => {
    const json = exportSaveJson();
    navigator.clipboard?.writeText(json).catch(() => {});
    setCopied(true);
    AudioManager.playSfx('click');
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="main-container">
      <div className="season-tabs">
        <div>
          <h1 style={{ fontSize: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={26} /> Biyo-Defter &amp; Zayıf Gen Analizi
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)' }}>
            Sensei’nin altın özetleri, ⚠️ ÖSYM tuzakları, zayıf gen istatistiklerin ve rozetlerin!
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button type="button" className={`btn btn-sm ${tab === 'notes' ? 'btn-primary' : 'btn-paper'}`} onClick={() => setTab('notes')}>
            📘 Konu Özetleri
          </button>
          <button type="button" className={`btn btn-sm ${tab === 'weak' ? 'btn-crimson' : 'btn-paper'}`} onClick={() => setTab('weak')}>
            🧬 Zayıf Genler ({weakList.length})
          </button>
          <button type="button" className={`btn btn-sm ${tab === 'badges' ? 'btn-amber' : 'btn-paper'}`} onClick={() => setTab('badges')}>
            <Trophy size={14} /> Rozetler ({save.unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </button>
        </div>
      </div>

      {tab === 'notes' && (
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '1rem', alignItems: 'start' }}>
          <aside className="comic-panel warm" style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--ink-muted)', padding: '0 0.25rem' }}>
              KAYITLI EPİZOT KARTLARI
            </div>
            {PLAYABLE_EPISODES.map((ep) => {
              const done = Boolean(save.completedEpisodes[ep.id]);
              return (
                <button
                  key={ep.id}
                  type="button"
                  className={`btn btn-sm ${selectedEpId === ep.id ? 'btn-amber' : 'btn-paper'}`}
                  style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                  onClick={() => {
                    AudioManager.playSfx('click');
                    setSelectedEpId(ep.id);
                  }}
                >
                  <span>{done ? '✅' : '📘'}</span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {ep.code}: {ep.curriculumTitle}
                  </span>
                </button>
              );
            })}
          </aside>

          <section className="comic-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <span className="ep-code">{selectedEp.code} • {selectedEp.season} {selectedEp.grade}. SINIF</span>
              <h2 style={{ fontSize: '1.45rem', marginTop: '0.35rem' }}>{selectedEp.curriculumTitle}</h2>
            </div>

            <DojoDiagram diagramId={selectedEp.notebookEntry.diagramId} />

            <div style={{ background: 'var(--emerald-pale)', border: '2.5px solid var(--ink)', borderRadius: 12, padding: '0.85rem 1rem' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>🥋 Sensei’nin Altın Kuralları</h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', fontWeight: 600, fontSize: '0.92rem' }}>
                {selectedEp.notebookEntry.goldenRules.map((r) => (
                  <li key={r} style={{ marginBottom: 4 }}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="osym-trap-box" style={{ flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <AlertTriangle size={18} /> ⚠️ ÖSYM TUZAKLARI
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                {selectedEp.notebookEntry.osymTraps.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>🔑 Kritik Kavramlar</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.6rem' }}>
                {selectedEp.notebookEntry.keyTerms.map((kt) => (
                  <div key={kt.term} style={{ background: 'var(--paper-warm)', border: '2px solid var(--ink)', borderRadius: 10, padding: '0.65rem' }}>
                    <div style={{ fontWeight: 800, color: 'var(--aqua)' }}>{kt.term}</div>
                    <div style={{ fontSize: '0.84rem', marginTop: 2 }}>{kt.def}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {tab === 'weak' && (
        <section className="comic-panel">
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>🧬 MİKRO-BOT’un Zayıf Gen Raporu</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', marginBottom: '1rem' }}>
            Boss savaşlarında ve ÖSYM sorularında hata yaptığın kazanımlar burada toplanır — böylece tam eksiğine çalışabilirsin!
          </p>
          {weakList.length === 0 ? (
            <div style={{ padding: '1.5rem', textAlign: 'center', background: 'var(--emerald-pale)', borderRadius: 12, border: '2.5px solid var(--ink)', fontWeight: 700 }}>
              ✨ Şu an hiç zayıf genin yok! Epizotları oynadıkça hata yaptığın başlıklar burada listelenecek.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {weakList.map((w) => (
                <div
                  key={w.tag}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.75rem 1rem',
                    borderRadius: 12,
                    border: '2px solid var(--ink)',
                    background: 'var(--paper-warm)',
                  }}
                >
                  <div>
                    <strong>{w.label}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      Epizot {w.episodeId} • Kod: <code>{w.tag}</code>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                    <span style={{ color: 'var(--crimson)', fontWeight: 800 }}>Hata: {w.misses}</span>
                    <span style={{ color: 'var(--emerald)', fontWeight: 800 }}>Telafi: {w.mastered}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'badges' && (
        <section className="comic-panel">
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.85rem' }}>🏆 Başarım Rozetleri</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.75rem' }}>
            {ACHIEVEMENTS.map((a) => {
              const has = save.unlockedAchievements.includes(a.id);
              return (
                <div
                  key={a.id}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 14,
                    border: '2.5px solid var(--ink)',
                    background: has ? 'var(--amber-pale)' : 'var(--paper-warm)',
                    opacity: has ? 1 : 0.62,
                  }}
                >
                  <div style={{ fontSize: '1.65rem' }}>{has ? a.icon : '🔒'}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginTop: 4 }}>{a.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-soft)', marginTop: 2 }}>{a.desc}</div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '2px dashed rgba(16,41,49,0.2)', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-paper btn-sm" onClick={handleCopySave}>
              <Download size={14} /> {copied ? 'Kayıt JSON Kopyalandı!' : 'Kaydı JSON Kopyala'}
            </button>
            <button
              type="button"
              className="btn btn-crimson btn-sm"
              onClick={() => {
                if (window.confirm('Tüm ilerlemen sıfırlansın mı?')) {
                  resetSave();
                }
              }}
            >
              <RotateCcw size={14} /> İlerlemeyi Sıfırla
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
