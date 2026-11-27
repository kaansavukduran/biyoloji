import React, { useEffect, useState } from 'react';
import { ChevronRight, FastForward } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';
import { CAST } from '../data/cast';
import type { DialogueLine } from '../types/game';
import { CharacterPortrait } from '../visuals/CharacterPortrait';

interface StoryCutsceneEngineProps {
  lines: DialogueLine[];
  playerName: string;
  badgeText?: string;
  onComplete: () => void;
}

export const StoryCutsceneEngine: React.FC<StoryCutsceneEngineProps> = ({
  lines,
  playerName,
  badgeText = 'HİKÂYE SAHNESİ',
  onComplete,
}) => {
  const [index, setIndex] = useState(0);
  const [shownChars, setShownChars] = useState(0);

  const current = lines[index];
  const resolvedText = (current?.text ?? '').replaceAll('{player}', playerName);

  useEffect(() => {
    if (current?.sfx) {
      AudioManager.playSfx(current.sfx);
    } else if (current?.isPlotTwistBeat) {
      AudioManager.playSfx('plot_twist');
    } else {
      AudioManager.playSfx('talk');
    }
  }, [index, current]);

  useEffect(() => {
    if (shownChars >= resolvedText.length) return;
    const t = window.setTimeout(() => {
      setShownChars((c) => Math.min(resolvedText.length, c + 3));
    }, 18);
    return () => window.clearTimeout(t);
  }, [shownChars, resolvedText]);

  if (!current) {
    return null;
  }

  const isTyping = shownChars < resolvedText.length;
  const member = CAST[current.speaker];
  const speakerLabel =
    current.speakerName ||
    (current.speaker === 'student' ? playerName : member?.name || 'Karakter');

  const handleNext = () => {
    if (isTyping) {
      setShownChars(resolvedText.length);
      return;
    }
    AudioManager.playSfx('click');
    if (index + 1 < lines.length) {
      setShownChars(0);
      setIndex((i) => i + 1);
    } else {
      onComplete();
    }
  };

  return (
    <section className="cutscene-stage" aria-label="Hikâye Sahnesi">
      <div className={`cutscene-scene-art ${current.isPlotTwistBeat ? 'twist' : ''}`}>
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 14,
            background: current.isPlotTwistBeat ? '#E11D48' : '#FBBF24',
            color: current.isPlotTwistBeat ? '#FFF' : '#102931',
            border: '2.5px solid #102931',
            borderRadius: 9,
            padding: '0.2rem 0.65rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.8rem',
          }}
        >
          {current.isPlotTwistBeat ? '⚡ BÜYÜK PLOT TWIST!' : badgeText}
        </div>
        <div
          style={{
            position: 'absolute',
            top: 12,
            right: 14,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: '#FDF8EC',
              background: 'rgba(16,41,49,0.75)',
              padding: '0.2rem 0.55rem',
              borderRadius: 7,
            }}
          >
            {index + 1} / {lines.length}
          </span>
          <button
            type="button"
            className="btn btn-dark btn-sm"
            onClick={() => {
              AudioManager.playSfx('click');
              onComplete();
            }}
          >
            <FastForward size={14} /> Geç
          </button>
        </div>

        {/* Dynamic character focus on stage */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.8rem', marginTop: '1.2rem' }}>
          <CharacterPortrait
            character={current.speaker}
            bossArtId={current.bossArtId}
            emotion={current.emotion}
            size={142}
            talking={isTyping}
            shaking={current.emotion === 'shocked' || current.isPlotTwistBeat}
          />
          {current.speaker !== 'student' && (
            <div style={{ opacity: 0.78, transform: 'scale(0.84)' }}>
              <CharacterPortrait character="student" size={106} />
            </div>
          )}
        </div>
      </div>

      <div className="dialogue-box" onClick={handleNext} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleNext()}>
        <div style={{ flex: 1 }}>
          <div
            className={`dialogue-speaker ${
              member?.isVillain ? 'villain' : current.speaker === 'sensei' ? 'sensei' : ''
            }`}
          >
            {speakerLabel}
          </div>
          <p className="dialogue-text">{resolvedText.slice(0, shownChars)}</p>
        </div>
        <button
          type="button"
          className="btn btn-amber"
          style={{ alignSelf: 'flex-end', flexShrink: 0 }}
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
        >
          {isTyping ? 'Tamamla' : index + 1 < lines.length ? 'Devam' : 'Başla!'}{' '}
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
};
