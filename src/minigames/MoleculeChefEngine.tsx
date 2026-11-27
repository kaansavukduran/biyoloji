import React, { useState } from 'react';
import { CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { MoleculeChefConfig } from '../types/game';

interface Props {
  config: MoleculeChefConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

export const MoleculeChefEngine: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  const [orderIdx, setOrderIdx] = useState(0);
  const [pot, setPot] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'success' | 'wrong'>('idle');

  const order = config.orders[orderIdx];

  const addIngredient = (id: string) => {
    if (status === 'success') return;
    if (pot.length >= order.requiredIds.length) return;
    AudioManager.playSfx('click');
    setPot((p) => [...p, id]);
    setStatus('idle');
  };

  const clearPot = () => {
    AudioManager.playSfx('click');
    setPot([]);
    setStatus('idle');
  };

  const cook = () => {
    const sortedPot = [...pot].sort();
    const sortedReq = [...order.requiredIds].sort();
    const match =
      sortedPot.length === sortedReq.length &&
      sortedPot.every((val, i) => val === sortedReq[i]);

    if (match) {
      setStatus('success');
      AudioManager.playSfx('enzyme_lock');
    } else {
      setStatus('wrong');
      AudioManager.playSfx('wrong');
      onMiss(order.conceptTag, order.targetName);
    }
  };

  const nextOrder = () => {
    AudioManager.playSfx('click');
    if (orderIdx + 1 < config.orders.length) {
      setOrderIdx((i) => i + 1);
      setPot([]);
      setStatus('idle');
    } else {
      AudioManager.playSfx('victory');
      onComplete();
    }
  };

  const getItem = (id: string) => config.pantry.find((p) => p.id === id);

  return (
    <section className="comic-panel" aria-label={config.title}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
        <div>
          <span className="ep-code">🧪 MOLEKÜL ŞEFİ • SİPARİŞ {orderIdx + 1}/{config.orders.length}</span>
          <h2 style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>{config.title}</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{config.instruction}</p>
        </div>
      </div>

      {/* Customer order banner */}
      <div
        style={{
          background: 'var(--amber-pale)',
          border: '3px solid var(--ink)',
          borderRadius: 14,
          padding: '0.9rem 1rem',
          marginBottom: '1rem',
        }}
      >
        <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--terracotta)' }}>
          📢 HÜCRE SİPARİŞİ ({order.requiredIds.length} BİLEŞEN GEREKLİ):
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginTop: 2 }}>
          Hedef Molekül: <strong>{order.targetName}</strong>
        </div>
        <p style={{ fontStyle: 'italic', fontSize: '0.92rem', marginTop: 3 }}>“{order.customerLine}”</p>
      </div>

      <div className="dojo-grid">
        {/* Pantry */}
        <div className="dojo-interactive-box">
          <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>📦 Monomer / Bileşen Kileri (Tıkla & Kazana At):</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            {config.pantry.map((item) => (
              <button
                key={item.id}
                type="button"
                className="lab-chip"
                style={{ background: item.color }}
                disabled={status === 'success'}
                onClick={() => addIngredient(item.id)}
              >
                <span>{item.label}</span>
                <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>({item.tag})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Reaction Cauldron */}
        <div
          style={{
            background: 'var(--stage-deep)',
            color: 'var(--paper)',
            border: '3px solid var(--ink)',
            borderRadius: 16,
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '0.8rem',
          }}
        >
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#FBBF24', marginBottom: '0.5rem' }}>
              ⚗️ SENTEZ KAZANI ({pot.length} / {order.requiredIds.length} Dolu):
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', minHeight: 54, alignItems: 'center' }}>
              {pot.length === 0 ? (
                <span style={{ color: '#94A3B8', fontSize: '0.88rem' }}>Soldaki kilerden doğru bileşenleri seç...</span>
              ) : (
                pot.map((id, i) => {
                  const it = getItem(id);
                  return (
                    <span
                      key={`${id}-${i}`}
                      style={{
                        background: it?.color || '#FBBF24',
                        color: '#102931',
                        border: '2px solid #FDF8EC',
                        borderRadius: 10,
                        padding: '0.35rem 0.65rem',
                        fontWeight: 800,
                        fontSize: '0.86rem',
                      }}
                    >
                      {it?.label || id}
                    </span>
                  );
                })
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              disabled={pot.length !== order.requiredIds.length || status === 'success'}
              onClick={cook}
            >
              <Flame size={17} /> Sentezle!
            </button>
            <button type="button" className="btn btn-dark" onClick={clearPot} disabled={status === 'success'}>
              <RotateCcw size={15} /> Temizle
            </button>
          </div>
        </div>
      </div>

      {status === 'wrong' && (
        <div style={{ marginTop: '0.9rem', padding: '0.75rem 1rem', borderRadius: 12, border: '2.5px solid var(--crimson)', background: 'var(--crimson-pale)', fontWeight: 700, fontSize: '0.9rem' }}>
          💥 Yanlış karışım! Kazanı temizleyip <strong>{order.targetName}</strong> yapısındaki doğru monomerleri tekrar dene!
        </div>
      )}

      {status === 'success' && (
        <div
          style={{
            marginTop: '0.9rem',
            padding: '0.85rem 1rem',
            borderRadius: 12,
            border: '2.5px solid var(--ink)',
            background: 'var(--emerald-pale)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.8rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, color: '#14532D', display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={19} /> {order.targetName} Sentezlendi! ({order.byproductText})
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: 2 }}>{order.explanation}</div>
          </div>
          <button type="button" className="btn btn-amber" onClick={nextOrder}>
            {orderIdx + 1 < config.orders.length ? 'Sonraki Sipariş →' : '⚔️ Boss Savaşına Geç!'}
          </button>
        </div>
      )}
    </section>
  );
};
