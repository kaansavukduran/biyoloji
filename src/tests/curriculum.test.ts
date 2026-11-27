import { describe, expect, it } from 'vitest';
import { FULL_CURRICULUM_ROADMAP, PLAYABLE_EPISODES } from '../data/episodes';

describe('BİYO-KAOS Full 30-Episode YKS Curriculum & Integrity', () => {
  it('defines and implements ALL 30 chronological YKS episodes (12 TYT + 18 AYT)', () => {
    expect(FULL_CURRICULUM_ROADMAP).toHaveLength(30);
    expect(PLAYABLE_EPISODES).toHaveLength(30);

    const tyt = PLAYABLE_EPISODES.filter((e) => e.season === 'TYT');
    const ayt = PLAYABLE_EPISODES.filter((e) => e.season === 'AYT');
    expect(tyt).toHaveLength(12);
    expect(ayt).toHaveLength(18);
    expect(PLAYABLE_EPISODES.map((e) => e.id)).toEqual(
      Array.from({ length: 30 }, (_, i) => i + 1)
    );
  });

  it('uses all 8 distinct interactive mini-game engines across the 30 episodes', () => {
    const enginesUsed = new Set(PLAYABLE_EPISODES.map((e) => e.miniGame.engine));
    expect(enginesUsed).toEqual(
      new Set([
        'microscope_detective',
        'molecule_chef',
        'homeostasis_mixer',
        'bio_flow_action',
        'bio_timeline',
        'pulse_rhythm',
        'eco_network',
        'evolution_sandbox',
      ])
    );
  });

  it('includes Plot Twist 1 (EP 12), Plot Twist 2 (EP 30), Adaptive Final Boss, and all 5 allies', () => {
    const ep12 = PLAYABLE_EPISODES.find((e) => e.id === 12);
    const ep30 = PLAYABLE_EPISODES.find((e) => e.id === 30);
    expect(ep12?.isPlotTwist).toBe(1);
    expect(ep30?.isPlotTwist).toBe(2);
    expect(ep30?.boss.isAdaptiveFinal).toBe(true);

    const allies = PLAYABLE_EPISODES.map((e) => e.allyUnlocked).filter(Boolean);
    expect(allies).toEqual(['aylin_atp', 'ribo_zom', 'bezelye_abi', 'kaptan_lokosit', 'kloro_cicek']);
  });

  it('validates every single episode structure, boss attacks, and ÖSYM questions', () => {
    const seenQuestionIds = new Set<string>();
    const seenAttackIds = new Set<string>();

    for (const ep of PLAYABLE_EPISODES) {
      expect(ep.storyIntro.length, `EP ${ep.id} storyIntro`).toBeGreaterThanOrEqual(2);
      expect(ep.dojoCards.length, `EP ${ep.id} dojoCards`).toBeGreaterThanOrEqual(2);
      expect(ep.boss.attacks.length, `EP ${ep.id} boss attacks`).toBeGreaterThanOrEqual(3);
      expect(ep.osymQuestions.length, `EP ${ep.id} osymQuestions`).toBeGreaterThanOrEqual(3);
      expect(ep.storyOutro.length, `EP ${ep.id} storyOutro`).toBeGreaterThanOrEqual(2);
      expect(ep.notebookEntry.goldenRules.length, `EP ${ep.id} goldenRules`).toBeGreaterThanOrEqual(3);
      expect(ep.notebookEntry.osymTraps.length, `EP ${ep.id} osymTraps`).toBeGreaterThanOrEqual(2);

      for (const atk of ep.boss.attacks) {
        expect(seenAttackIds.has(atk.id), `Duplicate attack id ${atk.id}`).toBe(false);
        seenAttackIds.add(atk.id);
        expect(atk.options.length).toBeGreaterThanOrEqual(4);
        expect(atk.correctIndex).toBeGreaterThanOrEqual(0);
        expect(atk.correctIndex).toBeLessThan(atk.options.length);
      }

      for (const q of ep.osymQuestions) {
        expect(seenQuestionIds.has(q.id), `Duplicate question id ${q.id}`).toBe(false);
        seenQuestionIds.add(q.id);
        expect(q.options.length).toBe(5);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(5);
        expect(q.explanation.length).toBeGreaterThan(15);
      }
    }

    expect(seenQuestionIds.size).toBeGreaterThanOrEqual(90);
  });
});
