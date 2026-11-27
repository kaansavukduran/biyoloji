import type { MusicTrack, SfxName } from '../types/game';

interface TrackPattern {
  tempo: number;
  wave: OscillatorType;
  bassWave: OscillatorType;
  melody: number[];
  bass: number[];
}

const TRACKS: Record<MusicTrack, TrackPattern> = {
  title: {
    tempo: 132,
    wave: 'triangle',
    bassWave: 'sine',
    melody: [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 587.33],
    bass: [130.81, 0, 196.0, 0, 174.61, 0, 196.0, 146.83],
  },
  map: {
    tempo: 112,
    wave: 'sine',
    bassWave: 'triangle',
    melody: [440, 523.25, 659.25, 587.33, 523.25, 493.88, 392, 440],
    bass: [110, 0, 164.81, 0, 130.81, 0, 146.83, 0],
  },
  dojo: {
    // Eastern pentatonic calm Sensei theme
    tempo: 92,
    wave: 'triangle',
    bassWave: 'sine',
    melody: [440, 493.88, 587.33, 659.25, 880, 659.25, 587.33, 493.88],
    bass: [110, 0, 146.83, 0, 164.81, 0, 146.83, 0],
  },
  lab: {
    tempo: 138,
    wave: 'square',
    bassWave: 'triangle',
    melody: [587.33, 659.25, 739.99, 880, 739.99, 659.25, 587.33, 493.88],
    bass: [146.83, 146.83, 220, 0, 185, 0, 196, 146.83],
  },
  boss: {
    tempo: 162,
    wave: 'sawtooth',
    bassWave: 'square',
    melody: [329.63, 392.0, 440, 493.88, 440, 392.0, 349.23, 329.63],
    bass: [82.41, 82.41, 98.0, 82.41, 110.0, 98.0, 87.31, 82.41],
  },
  final_boss: {
    tempo: 176,
    wave: 'sawtooth',
    bassWave: 'square',
    melody: [293.66, 349.23, 440, 523.25, 587.33, 523.25, 466.16, 440],
    bass: [73.42, 73.42, 87.31, 73.42, 110.0, 116.54, 110.0, 73.42],
  },
};

class AudioManagerImpl {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private musicVolume = 0.25;
  private sfxVolume = 0.45;
  private currentTrack: MusicTrack | null = null;
  private loopTimer: number | null = null;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSettings(enabled: boolean, musicVolume: number, sfxVolume: number) {
    this.enabled = enabled;
    this.musicVolume = musicVolume;
    this.sfxVolume = sfxVolume;
    if (!enabled) {
      this.stopMusic();
    } else if (this.currentTrack && !this.loopTimer) {
      this.playMusic(this.currentTrack);
    }
  }

  public playMusic(track: MusicTrack) {
    this.currentTrack = track;
    this.stopTimerOnly();
    if (!this.enabled || this.musicVolume <= 0.01) return;

    const pattern = TRACKS[track];
    const stepMs = Math.round((60 / pattern.tempo) * 500);
    this.step = 0;

    const tick = () => {
      if (!this.enabled || this.musicVolume <= 0.01) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;

      const idx = this.step % pattern.melody.length;
      const mFreq = pattern.melody[idx];
      const bFreq = pattern.bass[idx];
      const now = ctx.currentTime;

      if (mFreq > 0) {
        this.playTone(ctx, mFreq, pattern.wave, now, stepMs / 1100, this.musicVolume * 0.14);
      }
      if (bFreq > 0) {
        this.playTone(ctx, bFreq, pattern.bassWave, now, stepMs / 950, this.musicVolume * 0.18);
      }
      this.step += 1;
    };

    this.loopTimer = window.setInterval(tick, stepMs);
  }

  private stopTimerOnly() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public stopMusic() {
    this.stopTimerOnly();
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    type: OscillatorType,
    startTime: number,
    duration: number,
    gainLevel: number,
    slideTo?: number
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playSfx(name: SfxName) {
    if (!this.enabled || this.sfxVolume <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const v = this.sfxVolume * 0.32;

    switch (name) {
      case 'click':
        this.playTone(ctx, 580, 'triangle', now, 0.06, v * 0.7, 740);
        break;
      case 'talk':
        this.playTone(ctx, 320 + Math.random() * 140, 'triangle', now, 0.045, v * 0.45);
        break;
      case 'mikrobot_beep':
        this.playTone(ctx, 880, 'sine', now, 0.06, v * 0.7);
        this.playTone(ctx, 1180, 'sine', now + 0.065, 0.07, v * 0.7);
        break;
      case 'correct':
        this.playTone(ctx, 523.25, 'triangle', now, 0.09, v);
        this.playTone(ctx, 659.25, 'triangle', now + 0.08, 0.1, v);
        this.playTone(ctx, 783.99, 'triangle', now + 0.16, 0.16, v);
        break;
      case 'wrong':
        this.playTone(ctx, 260, 'sawtooth', now, 0.14, v * 0.8, 175);
        this.playTone(ctx, 185, 'sawtooth', now + 0.13, 0.18, v * 0.8, 120);
        break;
      case 'denature':
        this.playTone(ctx, 420, 'sawtooth', now, 0.35, v * 0.85, 95);
        break;
      case 'plazmoliz':
        this.playTone(ctx, 640, 'sine', now, 0.28, v * 0.8, 160);
        break;
      case 'enzyme_lock':
        this.playTone(ctx, 460, 'triangle', now, 0.05, v);
        this.playTone(ctx, 920, 'triangle', now + 0.05, 0.09, v);
        break;
      case 'gong':
        this.playTone(ctx, 165, 'sine', now, 0.65, v * 1.1, 148);
        this.playTone(ctx, 330, 'triangle', now, 0.45, v * 0.5, 290);
        break;
      case 'hit_boss':
        this.playTone(ctx, 240, 'square', now, 0.09, v, 520);
        this.playTone(ctx, 620, 'triangle', now + 0.07, 0.12, v, 880);
        break;
      case 'hit_player':
        this.playTone(ctx, 200, 'sawtooth', now, 0.18, v, 85);
        break;
      case 'atp_overdrive':
        [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
          this.playTone(ctx, f, 'triangle', now + i * 0.055, 0.14, v * 1.05);
        });
        break;
      case 'star':
        this.playTone(ctx, 784, 'sine', now, 0.09, v);
        this.playTone(ctx, 1046.5, 'sine', now + 0.08, 0.16, v);
        break;
      case 'unlock':
        [392, 523.25, 659.25, 1046.5].forEach((f, i) => {
          this.playTone(ctx, f, 'triangle', now + i * 0.07, 0.16, v);
        });
        break;
      case 'plot_twist':
        this.playTone(ctx, 130, 'sawtooth', now, 0.5, v * 1.1, 65);
        this.playTone(ctx, 196, 'square', now + 0.15, 0.45, v * 0.7, 92);
        break;
      case 'victory':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.playTone(ctx, f, 'triangle', now + i * 0.09, 0.24, v * 1.1);
        });
        break;
    }
  }
}

export const AudioManager = new AudioManagerImpl();
