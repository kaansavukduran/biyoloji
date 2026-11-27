import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { DojoCard } from '../types/game';
import { CharacterPortrait } from '../visuals/CharacterPortrait';
import { DojoDiagram } from '../visuals/DojoDiagrams';

interface DojoEngineProps {
  cards: DojoCard[];
  episodeTitle: string;
  onComplete: () => void;
}

export const DojoEngine: React.FC<DojoEngineProps> = ({ cards, episodeTitle, onComplete }) => {
  const [cardIdx, setCardIdx] = useState(0);
  const [interactedIds, setInteractedIds] = useState<Record<string, boolean>>({});

  const card = cards[cardIdx];
  const hasInteracted = Boolean(interactedIds[card.id]);

  const markInteracted = () => {
    setInteractedIds((prev) => ({ ...prev, [card.id]: true }));
  };

  return (
    <section className="comic-panel" aria-label="Sensei Dojo">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div>
          <span className="ep-code">🥋 SENSEİ DOJO • KART {cardIdx + 1}/{cards.length}</span>
          <h2 style={{ fontSize: '1.45rem', marginTop: '0.35rem' }}>{card.title}</h2>
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{episodeTitle}</p>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {cards.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={`btn btn-sm ${i === cardIdx ? 'btn-amber' : interactedIds[c.id] ? 'btn-primary' : 'btn-paper'}`}
              onClick={() => {
                AudioManager.playSfx('click');
                setCardIdx(i);
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="dojo-grid">
        <div>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--aqua)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sparkles size={15} /> {card.interactivePrompt}
            {hasInteracted && (
              <span style={{ color: 'var(--emerald)', display: 'inline-flex', alignItems: 'center', gap: 3, marginLeft: 'auto' }}>
                <CheckCircle2 size={15} /> Denendi!
              </span>
            )}
          </div>
          <DojoDiagram diagramId={card.diagramId} onInteract={markInteracted} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', justifyContent: 'space-between' }}>
          <div className="sensei-quote-box">
            <CharacterPortrait character="sensei" emotion="happy" size={64} />
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#14532D', marginBottom: 2 }}>
                BİYOLOJİ SENSEİ DER Kİ:
              </div>
              “{card.senseiQuote}”
            </div>
          </div>

          <div style={{ background: 'var(--paper-warm)', border: '2.5px solid var(--ink)', borderRadius: 12, padding: '0.85rem' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--ink-muted)', marginBottom: 4 }}>
              ALTIN MANTIK
            </div>
            <p style={{ fontSize: '0.94rem', fontWeight: 600 }}>{card.conceptSummary}</p>
          </div>

          {card.osymTrap && (
            <div className="osym-trap-box">
              <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontSize: '0.76rem', letterSpacing: '0.03em' }}>⚠️ ÖSYM TUZAĞI ALARMI!</div>
                <div>{card.osymTrap}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.1rem', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-paper"
          disabled={cardIdx === 0}
          onClick={() => {
            AudioManager.playSfx('click');
            setCardIdx((i) => Math.max(0, i - 1));
          }}
        >
          <ChevronLeft size={18} /> Önceki Kart
        </button>

        {cardIdx + 1 < cards.length ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              AudioManager.playSfx('gong');
              setCardIdx((i) => i + 1);
            }}
          >
            Sonraki Dojo Kartı <ChevronRight size={18} />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-amber btn-lg"
            onClick={() => {
              AudioManager.playSfx('unlock');
              onComplete();
            }}
          >
            🧪 Absürd Laboratuvar’a Geç! <ChevronRight size={20} />
          </button>
        )}
      </div>
    </section>
  );
};
