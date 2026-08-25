import { afterEach, describe, expect, it } from 'vitest';
import { generateSquadAISynergy } from '@/lib/gemini';
import { parseMatchRequirement } from '@/lib/matchPayload';
import { makeCandidate, makeRequirement } from './helpers';

describe('synergy fallback without API key', () => {
  afterEach(() => {
    delete process.env.GEMINI_API_KEY;
  });

  it('uses deterministic fallback when GEMINI_API_KEY is missing', async () => {
    delete process.env.GEMINI_API_KEY;
    const result = await generateSquadAISynergy(
      [makeCandidate({ primaryRole: 'Frontend' }), makeCandidate({ id: 'b', primaryRole: 'Backend' })],
      makeRequirement({ title: 'Prompt Wars Demo' })
    );

    expect(result.source).toBe('deterministic-fallback');
    expect(result.synergySummary.length).toBeGreaterThan(20);
    expect(result.keyStrengths.length).toBeGreaterThan(0);
    expect(result.recommendation.length).toBeGreaterThan(0);
  });

  it('uses deterministic fallback for an empty squad even if a placeholder key is set', async () => {
    process.env.GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
    const result = await generateSquadAISynergy([], makeRequirement());
    expect(result.source).toBe('deterministic-fallback');
  });
});

describe('match payload validation', () => {
  it('accepts a titled requirement and fills safe defaults', () => {
    const parsed = parseMatchRequirement({ title: 'NeuroFlow' });
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.requirement.title).toBe('NeuroFlow');
      expect(parsed.requirement.domain).toBe('Hackathon');
      expect(parsed.requirement.requiredSkills).toEqual([]);
    }
  });

  it('rejects missing titles', () => {
    const parsed = parseMatchRequirement({ description: 'no title' });
    expect(parsed.ok).toBe(false);
  });
});
