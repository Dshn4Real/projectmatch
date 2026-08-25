import { describe, expect, it } from 'vitest';
import {
  calculateAvailabilityScore,
  calculateSkillScore,
  evaluateCandidateMatch,
  rankCandidatesForProject,
} from '@/lib/matchEngine';
import { makeCandidate, makeRequirement } from './helpers';

describe('match scoring engine', () => {
  it('returns overall scores in the valid 30–99 range', () => {
    const candidate = makeCandidate({
      skills: [
        { name: 'React', level: 'Expert', category: 'Frontend' },
        { name: 'TypeScript', level: 'Advanced', category: 'Frontend' },
      ],
      availabilityHrs: 40,
      experienceYears: 8,
      pastProjectCount: 20,
    });
    const requirement = makeRequirement({ domain: 'Hackathon' });
    const breakdown = evaluateCandidateMatch(candidate, requirement);

    expect(breakdown.overallScore).toBeGreaterThanOrEqual(30);
    expect(breakdown.overallScore).toBeLessThanOrEqual(99);
    expect(breakdown.skillScore).toBeGreaterThanOrEqual(0);
    expect(breakdown.skillScore).toBeLessThanOrEqual(100);
  });

  it('scores skill coverage as a 0–100 value', () => {
    const { score, matchedSkills } = calculateSkillScore(
      [
        { name: 'React', level: 'Expert', category: 'Frontend' },
        { name: 'Go', level: 'Beginner', category: 'Backend' },
      ],
      ['React', 'TypeScript']
    );

    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(100);
    expect(matchedSkills).toContain('React');
    expect(matchedSkills).not.toContain('TypeScript');
  });

  it('awards full availability when hours meet the requirement', () => {
    expect(calculateAvailabilityScore(30, 20)).toBe(100);
    expect(calculateAvailabilityScore(10, 20)).toBeLessThan(100);
  });
});

describe('candidate ranking', () => {
  it('sorts stronger skill/availability matches ahead of weaker ones', () => {
    const requirement = makeRequirement({
      requiredSkills: ['PyTorch'],
      requiredAvailabilityHrs: 30,
      minExperienceYears: 5,
    });

    const specialist = makeCandidate({
      id: 'specialist',
      name: 'Specialist',
      primaryRole: 'ML/AI',
      skills: [{ name: 'PyTorch', level: 'Expert', category: 'AI/ML' }],
      availabilityHrs: 40,
      experienceYears: 8,
      pastProjectCount: 12,
    });

    const generalist = makeCandidate({
      id: 'generalist',
      name: 'Generalist',
      skills: [{ name: 'HTML', level: 'Beginner', category: 'Frontend' }],
      availabilityHrs: 8,
      experienceYears: 1,
      pastProjectCount: 1,
    });

    const ranked = rankCandidatesForProject([generalist, specialist], requirement);

    expect(ranked[0].id).toBe('specialist');
    expect(ranked[0].matchScore).toBeGreaterThanOrEqual(ranked[1].matchScore);
    ranked.forEach((row) => {
      expect(row.matchScore).toBeGreaterThanOrEqual(30);
      expect(row.matchScore).toBeLessThanOrEqual(99);
    });
  });
});
