import { describe, expect, it } from 'vitest';
import { FULL_CURRICULUM_ROADMAP, PLAYABLE_EPISODES } from '../data/episodes';

describe('BİYO-KAOS Curriculum & Episode Integrity', () => {
  it('defines all 30 chronological YKS episodes (12 TYT + 18 AYT)', () => {
    expect(FULL_CURRICULUM_ROADMAP).toHaveLength(30);
    const tyt = FULL_CURRICULUM_ROADMAP.filter((s) => s.season === 'TYT');
    const ayt = FULL_CURRICULUM_ROADMAP.filter((s) => s.season === 'AYT');
    expect(tyt).toHaveLength(12);
    expect(ayt).toHaveLength(18);
    expect(FULL_CURRICULUM_ROADMAP.map((s) => s.id)).toEqual(
      Array.from({ length: 30 }, (_, i) => i + 1)
    );
  });

  it('validates every playable episode structure, boss attacks, and ÖSYM questions', () => {
    expect(PLAYABLE_EPISODES.length).toBeGreaterThanOrEqual(3);

    for (const ep of PLAYABLE_EPISODES) {
      expect(ep.storyIntro.length).toBeGreaterThanOrEqual(2);
      expect(ep.dojoCards.length).toBeGreaterThanOrEqual(2);
      expect(ep.boss.attacks.length).toBeGreaterThanOrEqual(3);
      expect(ep.osymQuestions.length).toBeGreaterThanOrEqual(3);
      expect(ep.storyOutro.length).toBeGreaterThanOrEqual(2);
      expect(ep.notebookEntry.goldenRules.length).toBeGreaterThanOrEqual(2);

      for (const atk of ep.boss.attacks) {
        expect(atk.options.length).toBeGreaterThanOrEqual(3);
        expect(atk.correctIndex).toBeGreaterThanOrEqual(0);
        expect(atk.correctIndex).toBeLessThan(atk.options.length);
      }

      for (const q of ep.osymQuestions) {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.explanation.length).toBeGreaterThan(10);
      }
    }
  });
});
