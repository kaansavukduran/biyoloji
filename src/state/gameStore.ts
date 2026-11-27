import { createContext } from 'react';
import type { CharacterId, ExamRecord, SaveState } from '../types/game';

export interface GameContextValue {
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

export const GameContext = createContext<GameContextValue | null>(null);
