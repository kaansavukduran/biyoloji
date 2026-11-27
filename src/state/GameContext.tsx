import React, { createContext, useContext, useEffect, useState } from 'react';
import { AudioManager } from '../audio/AudioManager';
import { APP_VERSION } from '../config/version';
import type { CharacterId, ExamRecord, SaveState } from '../types/game';

const STORAGE_KEY = 'biyo_kaos_save_v1';

const DEFAULT_SAVE: SaveState = {
  version: APP_VERSION,
  playerName: 'Ege',
  xp: 0,
  completedEpisodes: {},
  weakGenes: {},
  unlockedAllies: ['mikrobot'],
  unlockedAchievements: [],
  freeExploreMode: false,
  soundEnabled: true,
  musicVolume: 0.25,
  sfxVolume: 0.5,
  examHistory: [],
};

function loadInitialSave(): SaveState {
  if (typeof window === 'undefined') return DEFAULT_SAVE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVE;
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      version: APP_VERSION,
      completedEpisodes: parsed.completedEpisodes ?? {},
      weakGenes: parsed.weakGenes ?? {},
      unlockedAllies: parsed.unlockedAllies ?? ['mikrobot'],
      unlockedAchievements: parsed.unlockedAchievements ?? [],
      examHistory: parsed.examHistory ?? [],
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

interface GameContextValue {
  save: SaveState;
  setPlayerName: (name: string) => void;
  toggleSound: () => void;
  setVolumes: (music: number, sfx: number) => void;
  toggleFreeExplore: () => void;
  recordWeakGene: (tag: string, label: string, episodeId: number) => void;
  masterWeakGene: (tag: string) => void;
  completeEpisode: (
    episodeId: number,
    stars: number,
    scorePct: number,
    allyUnlocked?: CharacterId
  ) => void;
  recordExamResult: (record: ExamRecord) => void;
  exportSaveJson: () => string;
  importSaveJson: (json: string) => boolean;
  resetSave: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [save, setSave] = useState<SaveState>(loadInitialSave);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage quota errors
    }
    AudioManager.setSettings(save.soundEnabled, save.musicVolume, save.sfxVolume);
  }, [save]);

  const setPlayerName = (name: string) => {
    const clean = name.trim().slice(0, 18) || 'Ege';
    setSave((s) => ({ ...s, playerName: clean }));
  };

  const toggleSound = () => {
    setSave((s) => ({ ...s, soundEnabled: !s.soundEnabled }));
  };

  const setVolumes = (musicVolume: number, sfxVolume: number) => {
    setSave((s) => ({ ...s, musicVolume, sfxVolume }));
  };

  const toggleFreeExplore = () => {
    setSave((s) => ({ ...s, freeExploreMode: !s.freeExploreMode }));
  };

  const recordWeakGene = (tag: string, label: string, episodeId: number) => {
    setSave((s) => {
      const existing = s.weakGenes[tag];
      return {
        ...s,
        weakGenes: {
          ...s.weakGenes,
          [tag]: {
            tag,
            label: existing?.label || label,
            misses: (existing?.misses ?? 0) + 1,
            mastered: existing?.mastered ?? 0,
            episodeId: existing?.episodeId ?? episodeId,
          },
        },
      };
    });
  };

  const masterWeakGene = (tag: string) => {
    setSave((s) => {
      const existing = s.weakGenes[tag];
      if (!existing) return s;
      return {
        ...s,
        weakGenes: {
          ...s.weakGenes,
          [tag]: { ...existing, mastered: existing.mastered + 1 },
        },
      };
    });
  };

  const completeEpisode = (
    episodeId: number,
    stars: number,
    scorePct: number,
    allyUnlocked?: CharacterId
  ) => {
    setSave((s) => {
      const prev = s.completedEpisodes[episodeId];
      const earnedXp = prev ? Math.max(0, (stars - prev.stars) * 60) + 30 : 120 + stars * 40;
      const nextCompleted = {
        ...s.completedEpisodes,
        [episodeId]: {
          stars: Math.max(prev?.stars ?? 0, stars),
          bestScore: Math.max(prev?.bestScore ?? 0, scorePct),
          completedAt: new Date().toISOString(),
        },
      };

      const nextAllies =
        allyUnlocked && !s.unlockedAllies.includes(allyUnlocked)
          ? [...s.unlockedAllies, allyUnlocked]
          : s.unlockedAllies;

      const ach = new Set(s.unlockedAchievements);
      ach.add('first_ep');
      if (episodeId === 3) ach.add('unit1_boss');
      if (stars >= 3) ach.add('perfect_dna');
      if ([1, 2, 3, 4, 5, 6, 7].every((id) => Boolean(nextCompleted[id]))) ach.add('grade9_done');
      if ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].every((id) => Boolean(nextCompleted[id]))) {
        ach.add('tyt_master');
      }
      if ([13, 14, 15, 16, 17, 18, 19, 20].every((id) => Boolean(nextCompleted[id]))) {
        ach.add('physiology_hero');
      }
      if (nextCompleted[30]) ach.add('ayt_master');

      return {
        ...s,
        xp: s.xp + earnedXp,
        completedEpisodes: nextCompleted,
        unlockedAllies: nextAllies,
        unlockedAchievements: Array.from(ach),
      };
    });
  };

  const recordExamResult = (record: ExamRecord) => {
    setSave((s) => {
      const ach = new Set(s.unlockedAchievements);
      ach.add('exam_ace');
      return {
        ...s,
        xp: s.xp + Math.max(25, Math.round(record.net * 20)),
        examHistory: [record, ...s.examHistory].slice(0, 15),
        unlockedAchievements: Array.from(ach),
      };
    });
  };

  const exportSaveJson = () => JSON.stringify(save, null, 2);

  const importSaveJson = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json) as Partial<SaveState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setSave({
        ...DEFAULT_SAVE,
        ...parsed,
        version: APP_VERSION,
      });
      return true;
    } catch {
      return false;
    }
  };

  const resetSave = () => {
    setSave(DEFAULT_SAVE);
  };

  return (
    <GameContext.Provider
      value={{
        save,
        setPlayerName,
        toggleSound,
        setVolumes,
        toggleFreeExplore,
        recordWeakGene,
        masterWeakGene,
        completeEpisode,
        recordExamResult,
        exportSaveJson,
        importSaveJson,
        resetSave,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
