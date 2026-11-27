import React from 'react';
import type { MiniGameConfig } from '../types/game';
import { BioFlowActionEngine } from './BioFlowActionEngine';
import { BioTimelineEngine } from './BioTimelineEngine';
import { EcoNetworkEngine } from './EcoNetworkEngine';
import { EvolutionSandboxEngine } from './EvolutionSandboxEngine';
import { HomeostasisMixerEngine } from './HomeostasisMixerEngine';
import { MicroscopeDetectiveEngine } from './MicroscopeDetectiveEngine';
import { MoleculeChefEngine } from './MoleculeChefEngine';
import { PulseRhythmEngine } from './PulseRhythmEngine';

interface Props {
  config: MiniGameConfig;
  onMiss: (tag: string, label: string) => void;
  onComplete: () => void;
}

export const MiniGameDispatcher: React.FC<Props> = ({ config, onMiss, onComplete }) => {
  switch (config.engine) {
    case 'microscope_detective':
      return <MicroscopeDetectiveEngine config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'molecule_chef':
      return <MoleculeChefEngine config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'homeostasis_mixer':
      return <HomeostasisMixerEngine config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'bio_flow_action':
      return <BioFlowActionEngine config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'bio_timeline':
      return <BioTimelineEngine config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'eco_network':
      return <EcoNetworkEngine config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'pulse_rhythm':
      return <PulseRhythmEngine config={config} onMiss={onMiss} onComplete={onComplete} />;
    case 'evolution_sandbox':
      return <EvolutionSandboxEngine config={config} onMiss={onMiss} onComplete={onComplete} />;
    default:
      return (
        <section className="comic-panel" style={{ textAlign: 'center', padding: '2rem' }}>
          <h3>Laboratuvar Motoru Yükleniyor...</h3>
          <button type="button" className="btn btn-amber" style={{ marginTop: '1rem' }} onClick={onComplete}>
            Devam Et →
          </button>
        </section>
      );
  }
};
