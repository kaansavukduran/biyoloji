import React, { useEffect, useRef, useState } from 'react';
import { Heart, ShieldAlert, Zap } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import type { BossAttack, BossConfig } from '../types/game';
import { CharacterPortrait } from '../visuals/CharacterPortrait';

interface BossBattleEngineProps {
  boss: BossConfig;
  playerName: string;
  adaptiveAttacks?: BossAttack[];
  onRecordMiss: (conceptTag: string, label: string) => void;
  onRecordMaster: (conceptTag: string) => void;
  onVictory: (hpRemaining: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const BossBattleEngine: React.FC<BossBattleEngineProps> = ({
  boss,
  playerName,
  adaptiveAttacks,
  onRecordMiss,
  onRecordMaster,
  onVictory,
}) => {
  const allAttacks = adaptiveAttacks && adaptiveAttacks.length > 0
    ? [...boss.attacks, ...adaptiveAttacks]
    : boss.attacks;

  const [playerHp, setPlayerHp] = useState(100);
  const [bossHp, setBossHp] = useState(boss.maxHp);
  const [combo, setCombo] = useState(0);
  const [turnIdx, setTurnIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
    overdrive?: boolean;
  } | null>(null);
  const [shakeTarget, setShakeTarget] = useState<'none' | 'player' | 'boss'>('none');
  const [defeated, setDefeated] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const currentAttack = allAttacks[turnIdx % allAttacks.length];

  // Lightweight 60FPS particle burst canvas for juicy hits!
  const spawnBurst = (color: string, side: 'left' | 'right') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const ox = side === 'left' ? w * 0.25 : w * 0.75;
    const oy = h * 0.5;

    const parts = Array.from({ length: 24 }, () => {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 5.5;
      return {
        x: ox,
        y: oy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 4 + Math.random() * 6,
        life: 1,
      };
    });

    let rafId = 0;
    const step = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.life -= 0.035;
        if (p.life > 0) {
          alive = true;
          ctx.globalAlpha = p.life;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (alive) {
        rafId = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };
    rafId = requestAnimationFrame(step);
    window.setTimeout(() => cancelAnimationFrame(rafId), 1200);
  };

  useEffect(() => {
    AudioManager.playMusic(boss.isAdaptiveFinal ? 'final_boss' : 'boss');
  }, [boss.isAdaptiveFinal]);

  const handleAnswer = (idx: number) => {
    if (selectedIdx !== null || defeated) return;
    setSelectedIdx(idx);

    const isCorrect = idx === currentAttack.correctIndex;
    if (isCorrect) {
      const nextCombo = combo + 1;
      const isOverdrive = nextCombo >= 3;
      const dmg = Math.ceil(boss.maxHp / allAttacks.length) + (isOverdrive ? 20 : 0);
      const nextBossHp = Math.max(0, bossHp - dmg);

      setCombo(isOverdrive ? 0 : nextCombo);
      setBossHp(nextBossHp);
      setShakeTarget('boss');
      AudioManager.playSfx(isOverdrive ? 'atp_overdrive' : 'hit_boss');
      spawnBurst(isOverdrive ? '#FBBF24' : '#22C55E', 'right');
      onRecordMaster(currentAttack.conceptTag);

      setFeedback({
        correct: true,
        overdrive: isOverdrive,
        message: isOverdrive
          ? `⚡ ATP OVERDRIVE! ${currentAttack.counterLine} (-${dmg} HP!)`
          : `💥 KUSURSUZ KARŞI SALDIRI! ${currentAttack.counterLine} (-${dmg} HP)`,
      });

      if (nextBossHp <= 0) {
        setDefeated(true);
        AudioManager.playSfx('victory');
      }
    } else {
      const nextPlayerHp = Math.max(15, playerHp - 22);
      setPlayerHp(nextPlayerHp);
      setCombo(0);
      setShakeTarget('player');
      AudioManager.playSfx('hit_player');
      spawnBurst('#E11D48', 'left');
      onRecordMiss(currentAttack.conceptTag, currentAttack.attackName);

      setFeedback({
        correct: false,
        message: currentAttack.senseiCorrection,
      });
    }

    window.setTimeout(() => setShakeTarget('none'), 450);
  };

  const handleNextTurn = () => {
    AudioManager.playSfx('click');
    if (defeated) {
      onVictory(playerHp);
      return;
    }
    setSelectedIdx(null);
    setFeedback(null);
    setTurnIdx((t) => t + 1);
  };

  const bossHpPct = Math.round((bossHp / boss.maxHp) * 100);

  return (
    <section className="battle-stage" aria-label={`Boss Savaşı: ${boss.name}`}>
      <canvas
        ref={canvasRef}
        width={900}
        height={240}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 240,
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      <div className="battle-arena-top">
        {/* Player Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <CharacterPortrait
            character="student"
            emotion={shakeTarget === 'player' ? 'shocked' : defeated ? 'victory' : 'normal'}
            size={92}
            shaking={shakeTarget === 'player'}
          />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              <span>{playerName}</span>
              <span style={{ color: '#86EFAC', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Heart size={15} fill="#22C55E" /> {playerHp} / 100
              </span>
            </div>
            <div className="hp-bar-outer">
              <div className="hp-bar-fill player" style={{ width: `${playerHp}%` }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginTop: '0.5rem', color: '#FBBF24', fontWeight: 700 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <Zap size={13} fill="#FBBF24" /> ATP OVERDRIVE
              </span>
              <span>{combo} / 3 Kombo</span>
            </div>
            <div className="hp-bar-outer" style={{ height: 11 }}>
              <div className="hp-bar-fill atp" style={{ width: `${(combo / 3) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Boss Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexDirection: 'row-reverse', textAlign: 'right' }}>
          <CharacterPortrait
            character="boss"
            bossArtId={boss.artId}
            emotion={defeated ? 'shocked' : shakeTarget === 'boss' ? 'angry' : 'smug'}
            size={104}
            talking={!defeated && selectedIdx === null}
            shaking={shakeTarget === 'boss'}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#FDA4AF', fontWeight: 700 }}>
              {boss.isAdaptiveFinal ? '👑 ADAPTİF FİNAL BOSS' : boss.isUnitBoss ? '💀 ÜNİTE BOSS’U' : '⚔️ MİNİ-BOSS'}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem' }}>
              {boss.name}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#CBD5E1' }}>{boss.title}</div>
            <div className="hp-bar-outer">
              <div className="hp-bar-fill boss" style={{ width: `${bossHpPct}%` }} />
            </div>
            <div style={{ fontSize: '0.76rem', marginTop: 3, fontFamily: 'var(--font-mono)', color: '#FDA4AF' }}>
              {bossHp} / {boss.maxHp} HP
            </div>
          </div>
        </div>
      </div>

      <div className="battle-card-bottom">
        {boss.allyHelp && !defeated && (
          <div
            style={{
              background: '#FEF3C7',
              border: '2px solid #102931',
              borderRadius: 10,
              padding: '0.45rem 0.75rem',
              marginBottom: '0.75rem',
              fontSize: '0.84rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span>🤝 <strong>{boss.allyHelp.name}</strong> yanında!</span>
            <span style={{ color: 'var(--ink-soft)' }}>{boss.allyHelp.bonusText}</span>
          </div>
        )}

        {defeated ? (
          <div style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
            <h3 style={{ fontSize: '1.65rem', color: 'var(--emerald)' }}>🎉 {boss.name} MAĞLUP EDİLDİ!</h3>
            <p style={{ marginTop: '0.5rem', fontWeight: 700, fontStyle: 'italic', color: 'var(--ink-soft)' }}>
              “{boss.defeatQuote}”
            </p>
            <button type="button" className="btn btn-amber btn-lg" style={{ marginTop: '1rem' }} onClick={handleNextTurn}>
              🎯 ÖSYM Kapsül Arenası’na Geç!
            </button>
          </div>
        ) : (
          <>
            <div className="attack-banner">
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#9F1239', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 5 }}>
                <ShieldAlert size={16} /> BOSS SALDIRISI: {currentAttack.attackName}
              </div>
              <div style={{ fontStyle: 'italic', fontSize: '0.92rem', marginTop: 3 }}>
                “{currentAttack.bossLine}”
              </div>
            </div>

            <div style={{ fontWeight: 800, fontSize: '1.02rem' }}>{currentAttack.question}</div>

            <div className="options-grid">
              {currentAttack.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (selectedIdx !== null) {
                  if (idx === currentAttack.correctIndex) cls += ' correct';
                  else if (idx === selectedIdx) cls += ' wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={selectedIdx !== null}
                    onClick={() => handleAnswer(idx)}
                  >
                    <span className="option-letter">{LETTERS[idx]}</span>
                    <span>{opt}</span>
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
                  border: '2.5px solid #102931',
                  background: feedback.correct ? '#DCFCE7' : '#FFE4E6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, fontWeight: 700, fontSize: '0.92rem' }}>
                  {!feedback.correct && (
                    <div style={{ fontSize: '0.78rem', color: '#9F1239', marginBottom: 3 }}>
                      🥋 SENSEİ MÜDAHALESİ (Zayıf Gen Havuzuna Kaydedildi!):
                    </div>
                  )}
                  {feedback.message}
                </div>
                <button type="button" className="btn btn-amber" onClick={handleNextTurn}>
                  Sonraki Hamle →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
