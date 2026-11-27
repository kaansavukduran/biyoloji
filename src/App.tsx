import React, { useState } from 'react';
import { BioNotebookScreen } from './screens/BioNotebookScreen';
import { EpisodeRunner } from './screens/EpisodeRunner';
import { ExamRushScreen } from './screens/ExamRushScreen';
import { HudBar } from './screens/HudBar';
import { TitleScreen } from './screens/TitleScreen';
import { WorldMapScreen } from './screens/WorldMapScreen';
import { GameProvider } from './state/GameContext';
import type { ScreenRoute } from './types/game';

const GameAppShell: React.FC = () => {
  const [route, setRoute] = useState<ScreenRoute>({ name: 'title' });

  return (
    <div className="app-shell">
      <HudBar route={route} onNavigate={setRoute} />
      {route.name === 'title' && <TitleScreen onNavigate={setRoute} />}
      {route.name === 'map' && (
        <WorldMapScreen initialSeason={route.season ?? 'TYT'} onNavigate={setRoute} />
      )}
      {route.name === 'episode' && (
        <EpisodeRunner key={route.episodeId} episodeId={route.episodeId} onNavigate={setRoute} />
      )}
      {route.name === 'notebook' && <BioNotebookScreen />}
      {route.name === 'exam' && <ExamRushScreen initialMode={route.mode} />}
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <GameAppShell />
    </GameProvider>
  );
}
