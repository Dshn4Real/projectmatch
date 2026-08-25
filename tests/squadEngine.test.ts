import { describe, expect, it } from 'vitest';
import { analyzeSquadSynergy } from '@/lib/squadEngine';
import { makeCandidate, makeRequirement } from './helpers';

describe('squad synergy calculation', () => {
  it('returns empty-squad defaults when there are no members', () => {
    const result = analyzeSquadSynergy([], makeRequirement());

    expect(result.skillCoverage).toBe(0);
    expect(result.synergyBaseScore).toBe(0);
    expect(result.readiness).toBe(0);
    expect(result.skillGaps.length).toBeGreaterThan(0);
  });

  it('computes skill coverage from overlapping required skills', () => {
    const members = [
      makeCandidate({
        id: 'a',
        skills: [{ name: 'React', level: 'Expert', category: 'Frontend' }],
      }),
      makeCandidate({
        id: 'b',
        primaryRole: 'Backend',
        skills: [{ name: 'TypeScript', level: 'Advanced', category: 'Backend' }],
      }),
    ];
    const requirement = makeRequirement({ requiredSkills: ['React', 'TypeScript', 'Rust'] });
    const result = analyzeSquadSynergy(members, requirement);

    expect(result.coveredSkills).toEqual(['React', 'TypeScript']);
    expect(result.skillGaps).toEqual(['Rust']);
    expect(result.skillCoverage).toBe(67);
  });

  it('applies a duplicate-role penalty when two members share a role', () => {
    const members = [
      makeCandidate({ id: 'a', primaryRole: 'Frontend' }),
      makeCandidate({ id: 'b', primaryRole: 'Frontend', name: 'Clone' }),
    ];
    const diverse = analyzeSquadSynergy(
      [
        makeCandidate({ id: 'a', primaryRole: 'Frontend' }),
        makeCandidate({ id: 'b', primaryRole: 'Backend' }),
      ],
      makeRequirement()
    );
    const duplicated = analyzeSquadSynergy(members, makeRequirement());

    expect(duplicated.duplicateRolePenalty).toBeGreaterThan(0);
    expect(duplicated.roleDiversity).toBeLessThan(diverse.roleDiversity);
  });
});
